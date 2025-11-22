import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import PatientDashboard from "./pages/PatientDashBoard.jsx";
import HomePage from "./pages/HomePage.jsx";
import Signup from "./pages/Signup.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* temporary homepage */}
        <Route path="/" element={<HomePage />} />

        {/* signup/login */}
        <Route path="/signup" element={<Signup />} />

        {/* patient dashboard */}
        <Route path="/dashboard" element={<PatientDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
