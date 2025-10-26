import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Search from "./views/search.jsx";
import Results from "./views/results.jsx";
import NavBar from "./components/navbar.jsx";

function App() {
  return (
    <Router>
      <NavBar />
      <main>
        <Routes>
          <Route path="/" element={<Search />} />
          <Route path="/results" element={<Results />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
