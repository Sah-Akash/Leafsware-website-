import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SizingShowcase from "./components/SizingShowcase";
import Features from "./components/Features";
import EcoAdvisor from "./components/EcoAdvisor";
import InquiryForm from "./components/InquiryForm";
import Footer from "./components/Footer";
import AboutUs from "./components/AboutUs";
import ContactUsPage from "./components/ContactUsPage";
import { motion, AnimatePresence } from "motion/react";
import { Leaf, Award, Recycle, ShieldCheck } from "lucide-react";

export default function App() {
  const [currentPage, setCurrentPage] = useState<"home" | "about" | "contact">("home");
  const [activeTab, setActiveTab] = useState<string>("explore");

  const navigateTo = (tabId: string) => {
    setActiveTab(tabId);
    
    if (tabId === "about") {
      setCurrentPage("about");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (tabId === "contact") {
      setCurrentPage("contact");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setCurrentPage("home");
      
      // Allow minor delay for DOM re-render if switching tabs
      setTimeout(() => {
        let target = tabId;
        if (tabId === "planner") target = "planner";
        if (tabId === "impact") target = "planner";
        if (tabId === "explore") target = "explore";
        if (tabId === "packaging") target = "packaging";
        
        const section = document.getElementById(target);
        if (section) {
          section.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-sand flex flex-col font-sans antialiased text-earth selection:bg-sage/40 selection:text-forest-dark">
      
      {/* Top sticky brand header bar */}
      <Navbar activeTab={activeTab} setActiveTab={navigateTo} />

      {/* Main Container workflow */}
      <main className="flex-1">
        
        <AnimatePresence mode="wait">
          {currentPage === "home" && (
            <motion.div
              key="home-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Hero Interactive section */}
              <Hero onCtaclick={navigateTo} />

              {/* Brand promise banner (horizontal quick ribbon) */}
              <section className="bg-forest py-6 border-y border-forest-dark">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center text-sand/90 text-sm">
                    <div className="flex items-center justify-center gap-2">
                      <Recycle className="w-5 h-5 text-sand" />
                      <span className="font-mono tracking-wider text-xs">100% HOME COMPOSTABLE</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <Award className="w-5 h-5 text-sand" />
                      <span className="font-mono tracking-wider text-xs">ZERO CHEMICAL RESIDUES</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-sand" />
                      <span className="font-mono tracking-wider text-xs">HOT-LIQUID RESISTANT</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <Leaf className="w-5 h-5 text-sand animate-pulse" />
                      <span className="font-mono tracking-wider text-xs font-bold">SAVING FORESTS HANDMADE</span>
                    </div>
                  </div>
                </div>
              </section>

              {/* Plate Sizing Portfolio Showcase panel */}
              <SizingShowcase />

              {/* Generative Eco Planner & Carbon Advisor Tool */}
              <EcoAdvisor />

              {/* Sustainable Cardboard Carton Features & Materials spec sheet */}
              <Features />

              {/* Wholesale pricing estimates & direct trade submission form */}
              <InquiryForm />
            </motion.div>
          )}

          {currentPage === "about" && (
            <motion.div
              key="about-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <AboutUs />
            </motion.div>
          )}

          {currentPage === "contact" && (
            <motion.div
              key="contact-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <ContactUsPage />
            </motion.div>
          )}
        </AnimatePresence>

      </main>

      {/* Ribboned, structured footer */}
      <Footer onNavigate={navigateTo} />

    </div>
  );
}
