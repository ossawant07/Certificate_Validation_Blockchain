const express = require("express");
const cors = require("cors");
const db = require("./db");
const multer = require("multer");
const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const fs = require("fs");
const path = require("path");
const QRCode = require("qrcode");

const {
  storeHashOnBlockchain,
  getHashFromBlockchain,
} = require("./blockchain");

const app = express();

/* -------------------- MIDDLEWARE -------------------- */
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

/* -------------------- ENSURE FOLDERS EXIST -------------------- */
["uploads/certificates", "uploads/photos", "uploads/qrcodes"].forEach(
  (dir) => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }
);

/* -------------------- MULTER CONFIG -------------------- */
const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      if (file.fieldname === "certificate") {
        cb(null, "uploads/certificates");
      } else {
        cb(null, "uploads/photos");
      }
    },
    filename: (req, file, cb) => {
      cb(null, Date.now() + "_" + file.originalname);
    },
  }),
});

/* -------------------- ROOT -------------------- */
app.get("/", (req, res) => {
  res.send("Backend running");
});

/* -------------------- LOGIN ADMIN -------------------- */
// Admin Login (simple)
app.post("/api/admin/login", (req, res) => {
  const { username, password } = req.body;

  // hardcoded admin (acceptable for college)
  if (username === "admin" && password === "admin123") {
    return res.json({ success: true });
  }

  res.status(401).json({ success: false });
});


/* -------------------- REGISTER STUDENT -------------------- */
app.post("/api/admin/register-student", async (req, res) => {
  const { name, roll_no, password } = req.body;

  if (!name || !roll_no || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const sql =
    "INSERT INTO students (name, roll_no, password) VALUES (?, ?, ?)";

  db.query(sql, [name, roll_no, hashedPassword], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Student registered successfully" });
  });
});

/* -------------------- LOGIN STUDENT -------------------- */
// Student Login
app.post("/api/student/login", (req, res) => {
  const { student_id, password } = req.body;

  if (!student_id || !password) {
    return res.status(400).json({ success: false });
  }

  const sql = "SELECT * FROM students WHERE roll_no = ?";

  db.query(sql, [student_id], async (err, rows) => {
    if (err || rows.length === 0) {
      return res.status(401).json({ success: false });
    }

    const student = rows[0];
    const isMatch = await bcrypt.compare(password, student.password);

    if (!isMatch) {
      return res.status(401).json({ success: false });
    }

    res.json({ success: true });
  });
});

/* -------------------- GET STUDENT CERTIFICATE -------------------- */
// Get Student Certificate
app.get("/api/student/certificates/:studentId", (req, res) => {
  const { studentId } = req.params;

  const sql = `
    SELECT cert_id, cert_path, tx_hash
    FROM certificates
    WHERE student_id = ?
    ORDER BY id DESC
  `;

  db.query(sql, [studentId], (err, rows) => {
    if (err || rows.length === 0) {
      return res.json([]);
    }

    const certs = rows.map(cert => ({
      cert_id: cert.cert_id,
      tx_hash: cert.tx_hash,
      cert_path: `http://localhost:5000/${cert.cert_path}`,
      qr_url: `http://localhost:5000/uploads/qrcodes/${cert.cert_id}.png`,
    }));

    res.json(certs);
  });
});


/* -------------------- ISSUE CERTIFICATE -------------------- */
app.post(
  "/api/admin/issue-certificate",
  upload.fields([
    { name: "certificate", maxCount: 1 },
    { name: "photo", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const { student_id } = req.body;

      if (!student_id)
        return res.status(400).json({ message: "Student ID required" });

      if (!req.files?.certificate || !req.files?.photo)
        return res
          .status(400)
          .json({ message: "Certificate or photo missing" });

      const certPath = req.files.certificate[0].path;
      const photoPath = req.files.photo[0].path;

      /* Generate Hash */
      const fileBuffer = fs.readFileSync(certPath);
      const certHash = crypto
        .createHash("sha256")
        .update(fileBuffer)
        .digest("hex");

      /* Certificate ID */
      const certId = "CERT_" + Date.now();

      /* Store on Blockchain */
      const txHash = await storeHashOnBlockchain(certId, certHash);

      /* Generate QR Code */
      const verifyUrl = `http://localhost:5173/verifier/${certId}`;
      const qrPath = `uploads/qrcodes/${certId}.png`;
      await QRCode.toFile(qrPath, verifyUrl);

      /* Save to DB */
      const sql = `
        INSERT INTO certificates
        (student_id, cert_id, cert_path, photo_path, cert_hash, tx_hash)
        VALUES (?, ?, ?, ?, ?, ?)
      `;

      db.query(
        sql,
        [student_id, certId, certPath, photoPath, certHash, txHash],
        (err) => {
          if (err) return res.status(500).json(err);

          res.json({
            message: "Certificate issued & stored on blockchain",
            cert_id: certId,
            blockchain_tx: txHash,
            qr_url: `http://localhost:5000/uploads/qrcodes/${certId}.png`
          });
        }
      );
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Server error" });
    }
  }
);

/* -------------------- VERIFY CERTIFICATE -------------------- */
app.get("/api/verify/:certId", async (req, res) => {
  const { certId } = req.params;

  const sql = `
    SELECT cert_path, photo_path, cert_hash, tx_hash
    FROM certificates
    WHERE cert_id = ?
    LIMIT 1
  `;

  db.query(sql, [certId], async (err, rows) => {
    if (err || rows.length === 0) {
      return res.json({
        valid: false,
        message: "Certificate not found",
      });
    }

    const { cert_path, photo_path, cert_hash, tx_hash } = rows[0];

    // 1️⃣ Recalculate hash from stored PDF
    const fileBuffer = fs.readFileSync(cert_path);
    const localHash = crypto
      .createHash("sha256")
      .update(fileBuffer)
      .digest("hex");

    // 2️⃣ Fetch hash from blockchain
    const chainHash = await getHashFromBlockchain(certId);

    if (!chainHash) {
      return res.json({
        valid: false,
        message: "Blockchain record not found",
      });
    }

    // 3️⃣ Compare hashes
    if (localHash === chainHash && localHash === cert_hash) {
      return res.json({
        valid: true,
        certId,
        tx_hash,
        cert_path: `http://localhost:5000/${cert_path}`,
        photo_path: `http://localhost:5000/${photo_path}`,
      });
    } else {
      return res.json({
        valid: false,
        message: "Certificate tampered",
      });
    }
  });
});

/* -------------------- SERVER -------------------- */
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
