import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { P_Reproductor } from "./pages/pagina-reproductor";
import { P_Admin } from "./pages/pagina-admin";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<P_Reproductor />} />
        <Route path="/admin" element={<P_Admin />} />
      </Routes>
    </Router>
  );
}

export default App;
