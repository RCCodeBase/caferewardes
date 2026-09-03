import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import VerificationDetails from "./pages/VerificationDetails";
import CodeVerification from "./pages/CodeVerification";
import Tasks from "./pages/Tasks";
import Spinner from "./pages/Spinner";
import RewardSuccess from "./pages/RewardSuccess";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/verificationdetails" element={<VerificationDetails />} />
        <Route path="/code" element={<CodeVerification />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/spinner" element={<Spinner />} />
          <Route path="/reward-success" element={<RewardSuccess />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
