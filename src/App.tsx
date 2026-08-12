import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import VerificcationDetails from "./pages/VerificcationDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route index element={<VerificcationDetails />} />
      </Route>
    </Routes>
  );
}

export default App;
