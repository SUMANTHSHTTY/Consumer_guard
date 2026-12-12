import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DisputeProvider } from "./context/DisputeContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LandingPage from "./pages/LandingPage";
import ComplaintPage from "./pages/ComplaintPage";
import DocumentUploadPage from "./pages/DocumentUploadPage";
import DashboardPage from "./pages/DashboardPage";
import LetterGeneratorPage from "./pages/LetterGeneratorPage";
import ConsumerRightsPage from "./pages/ConsumerRightsPage";
import AboutPage from "./pages/AboutPage";

export default function App() {
  return (
    <DisputeProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/submit" element={<ComplaintPage />} />
              <Route path="/upload" element={<DocumentUploadPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/letter" element={<LetterGeneratorPage />} />
              <Route path="/rights" element={<ConsumerRightsPage />} />
              <Route path="/about" element={<AboutPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </DisputeProvider>
  );
}
