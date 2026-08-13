import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import VerificationDetails from "./pages/VerificationDetails";
import CodeVerification from "./pages/CodeVerification";
import Tasks from "./pages/Tasks";
import Spinner from "./pages/Spinner";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Spinner />} />
        <Route path="/verificationdetails" element={<VerificationDetails />} />
        <Route path="/code" element={<VerificationDetails />} />
        <Route path="/tasks" element={<Tasks />} />
      </Route>
    </Routes>
  );
}

export default App;
