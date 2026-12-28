import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import Home from "./components/Home";
import Pitanga1 from "./pages/Pitanga1";
import Pitanga2 from "./pages/Pitanga2";
import Pitanga3 from "./pages/Pitanga3";
import Pitanga4 from "./pages/Pitanga4";
import Pitanga5 from "./pages/Pitanga5";
import Pitanga6 from "./pages/Pitanga6";
import Pitanga7 from "./pages/Pitanga7";
import Pitanga8 from "./pages/Pitanga8";
import Pitanga9 from "./pages/Pitanga9";

// Ao trocar de página volta para o topo; se o link tiver #ancora (ex.: /#quartos), rola até ela
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

function App() {
  const [lang, setLang] = useState("pt"); // idioma compartilhado entre as páginas

  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home lang={lang} setLang={setLang} />} />
        {/* Uma página para cada quarto */}
        <Route path="/quartos/pitanga-1" element={<Pitanga1 lang={lang} setLang={setLang} />} />
        <Route path="/quartos/pitanga-2" element={<Pitanga2 lang={lang} setLang={setLang} />} />
        <Route path="/quartos/pitanga-3" element={<Pitanga3 lang={lang} setLang={setLang} />} />
        <Route path="/quartos/pitanga-4" element={<Pitanga4 lang={lang} setLang={setLang} />} />
        <Route path="/quartos/pitanga-5" element={<Pitanga5 lang={lang} setLang={setLang} />} />
        <Route path="/quartos/pitanga-6" element={<Pitanga6 lang={lang} setLang={setLang} />} />
        <Route path="/quartos/pitanga-7" element={<Pitanga7 lang={lang} setLang={setLang} />} />
        <Route path="/quartos/pitanga-8" element={<Pitanga8 lang={lang} setLang={setLang} />} />
        <Route path="/quartos/pitanga-9" element={<Pitanga9 lang={lang} setLang={setLang} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;