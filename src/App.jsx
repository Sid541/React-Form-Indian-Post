import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import PincodeDetails from "./Pages/PincodeDetails";

function App() {
  return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:pincode" element={<PincodeDetails />} />
      </Routes>
  );
}

export default App;