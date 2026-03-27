import { BrowserRouter, Routes, Route } from "react-router-dom";
import PublicLayout from "./components/PublicLayout";
import AdminLayout from "./components/AdminLayout";
import Landing from "./pages/Landing";
import AdminLogin from "./pages/AdminLogin";
import Admin from "./pages/Admin";
import AdminRegisterStudent from "./pages/AdminRegisterStudent";
import AdminIssueCertificate from "./pages/AdminIssueCertificate";
import Student from "./pages/Student";
import Verifier from "./pages/Verifier";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/student" element={<Student />} />
          <Route path="/verifier" element={<Verifier />} />
          <Route path="/verifier/:certId" element={<Verifier />} />
        </Route>

        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/register" element={<AdminRegisterStudent />} />
          <Route path="/admin/issue" element={<AdminIssueCertificate />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
