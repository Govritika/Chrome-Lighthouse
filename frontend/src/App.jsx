import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ScanList from "./components/ScanList";

function App() {
  return (
    <Router>
      <Routes>
        {/* Default route → Home */}
        <Route path="/" element={<Home />} />
        <Route path="/list" element={<ScanList />}/>
      </Routes>
    </Router>
  );
}

export default App;
