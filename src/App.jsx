import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import SBSPOS from "./pages/SBSPOS.jsx";
import CitrusPave from "./pages/CitrusPave.jsx";
import DarEArqamPortal from "./pages/DarEArqamPortal.jsx";
import CitrusCityResidencia from "./pages/CitrusCityResidencia.jsx";
import LeadGenAI from "./pages/LeadGenAI.jsx";
import PizzaGharPOS from "./pages/PizzaGharPOS.jsx";
import QuranLearn from "./pages/QuranLearn.jsx";
import NotFound from "./pages/NotFound.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import WhatsAppButton from "./components/WhatsAppButton.jsx";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <WhatsAppButton />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/sbs-pos" element={<SBSPOS />} />
        <Route path="/projects/citrus-pave" element={<CitrusPave />} />
        <Route path="/projects/dar-e-arqam-portal" element={<DarEArqamPortal />} />
        <Route path="/projects/citrus-city-residencia" element={<CitrusCityResidencia />} />
        <Route path="/projects/leadgen-ai" element={<LeadGenAI />} />
        <Route path="/projects/pizzaghar-pos" element={<PizzaGharPOS />} />
        <Route path="/projects/quran-learn" element={<QuranLearn />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
