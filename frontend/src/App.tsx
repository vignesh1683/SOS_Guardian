import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./components/Landing";
import UserTypeSelection from "./components/UserTypeSelection";
import Setup from "./components/Setup";
import Detection from "./components/Detection";


function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/usertype" element={<UserTypeSelection />} />
          <Route path="/setup" element={<Setup />} />
          <Route path="/detection" element={<Detection />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
