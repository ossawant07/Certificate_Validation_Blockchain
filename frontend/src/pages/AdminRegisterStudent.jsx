import { useState } from "react";
import axios from "axios";

export default function AdminRegisterStudent() {
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/admin/register-student",
        {
          name,
          roll_no: rollNo,
          password,
        }
      );

      setMessage(res.data.message);
      setName("");
      setRollNo("");
      setPassword("");
    } catch (err) {
      setMessage("Error registering student");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <form
        onSubmit={submitHandler}
        className="bg-white p-8 rounded-xl shadow-md w-96"
      >
        <h1 className="text-2xl font-bold mb-6 text-center">
          Register Student
        </h1>

        <input
          type="text"
          placeholder="Student Name"
          className="w-full border p-2 mb-4 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Student ID / Roll No"
          className="w-full border p-2 mb-4 rounded"
          value={rollNo}
          onChange={(e) => setRollNo(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-4 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
        >
          Register Student
        </button>

        {message && (
          <p className="mt-4 text-center text-sm font-semibold text-green-600">
            {message}
          </p>
        )}
      </form>
    </div>
  );
}
