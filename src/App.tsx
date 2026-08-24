import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import VerificationDetails from "./pages/VerificationDetails";
import CodeVerification from "./pages/CodeVerification";
import Tasks from "./pages/Tasks";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/verificationdetails" element={<VerificationDetails />} />
        <Route path="/code" element={<CodeVerification />} />
        <Route path="/tasks" element={<Tasks />} />
      </Route>
    </Routes>
  );
}

export default App;
