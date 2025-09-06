import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UrlShortener from "./pages/UrlShortener";
import RedirectPage from "./pages/RedirectPage";
import StatsPage from "./pages/StatsPage";
import { LoggerProvider } from "./utils/Logger";

function App() {
  return (
    <LoggerProvider>
      <Router>
        <Routes>
          <Route path="/" element={<UrlShortener />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="/:shortCode" element={<RedirectPage />} />
        </Routes>
      </Router>
    </LoggerProvider>
  );
}

export default App;
