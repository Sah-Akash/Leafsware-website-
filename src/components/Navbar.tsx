import { useState } from "react";
import { Leaf, Menu, X, Shield, RefreshCw, Sparkles, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "explore", label: "Our Plate Sizing" },
    { id: "planner", label: "AI Event Planner" },
    { id: "packaging", label: "Sustainable Packaging" },
    { id: "about", label: "About Us" },
    { id: "contact", label: "Contact Us" }
  ];

  return (
    <header className="sticky top-0 z-50 bg-sand/95 backdrop-blur-md border-b border-forest/30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Section */}
          <div className="flex items-center gap-3">
            <div className="bg-forest text-sand p-2.5 rounded-full flex items-center justify-center shadow-md">
              <Leaf className="w-6 h-6 stroke-[1.8]" />
            </div>
            <div>
              <div id="navbar-brand-title" className="font-serif text-2xl font-bold tracking-wider text-forest leading-none">
                LEAFSWARE
              </div>
              <span className="text-[9px] font-mono tracking-[0.25em] text-kraft-dark uppercase font-medium">
                Natural • Sustainable • Responsible
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-4 py-2 text-sm font-medium transition-all duration-300 rounded-full cursor-pointer ${
                  activeTab === item.id
                    ? "bg-forest text-sand shadow-sm"
                    : "text-earth hover:text-forest hover:bg-kraft-light/20"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop Core Certification Badge */}
          <div className="hidden lg:flex items-center gap-4 text-xs font-mono text-forest/70 bg-sage-light/40 border border-sage/30 px-3 py-1.5 rounded-full">
            <span className="flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-forest" /> 100% Chemical-Free
            </span>
            <span className="w-1 h-1 bg-sage rounded-full" />
            <span className="flex items-center gap-1">
              <RefreshCw className="w-3.5 h-3.5 text-forest" /> Biodegradable
            </span>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-earth hover:text-forest p-2 focus:outline-hidden"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-sand border-b border-kraft/20 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-6 space-y-1 sm:px-3 text-center border-t border-kraft/10">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`block w-full text-center px-4 py-3 text-base font-medium rounded-lg ${
                    activeTab === item.id
                      ? "bg-forest text-sand"
                      : "text-earth hover:bg-kraft-light/35 hover:text-forest"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 border-t border-kraft/20 flex flex-col items-center gap-2 text-xs font-mono text-forest-light px-4">
                <div className="flex items-center gap-1 justify-center">
                  <Shield className="w-3.5 h-3.5" /> 100% Food-Safe Certified
                </div>
                <div className="flex items-center gap-1 justify-center">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '8s' }} /> Sal Leaf Compostable
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
