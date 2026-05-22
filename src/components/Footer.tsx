import { Leaf, Church, Heart, Flame, Gift, Award, Trees, MessageCircle } from "lucide-react";

interface FooterProps {
  onNavigate?: (tabId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const usageCategories = [
    { label: "CATERING", icon: "🍽️" },
    { label: "WEDDINGS", icon: "💍" },
    { label: "EVENTS", icon: "🎪" },
    { label: "RESTAURANTS", icon: "🏪" },
    { label: "TEMPLES", icon: "⛩️" },
    { label: "PARTIES", icon: "🎉" }
  ];

  return (
    <footer className="bg-forest-dark text-sand/80 pt-12 pb-8 border-t border-forest/25 relative overflow-hidden">
      {/* Decorative leaf water stamp in bg */}
      <div className="absolute right-[-100px] bottom-[-100px] text-forest/5 pointer-events-none select-none">
        <Leaf className="w-[300px] h-[300px] rotate-45" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* Ribbon of usage categories shown at the bottom of the packaging mockup */}
        <div className="bg-forest/40 border border-forest/25 rounded-2xl p-4 sm:p-6">
          <span className="block text-center font-mono text-[10px] tracking-[0.25em] text-sand/90 font-extrabold uppercase mb-4 sm:mb-5">
            OPTIMIZED ECO-FRIENDLY DINING TARGETS
          </span>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 text-center items-center justify-center">
            {usageCategories.map((cat, idx) => (
              <div key={idx} className="flex flex-col items-center gap-1.5 group select-none">
                <span className="text-xl filter grayscale group-hover:grayscale-0 transition-all duration-300 transform group-hover:scale-110">
                  {cat.icon}
                </span>
                <span className="text-[10px] font-mono tracking-widest font-extrabold text-sand/60 group-hover:text-sand transition-colors duration-300">
                  {cat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Column division */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="bg-sand text-forest p-2 rounded-full border border-forest/30">
                <Leaf className="w-5 h-5 text-forest" />
              </div>
              <span className="font-serif text-xl font-bold tracking-wider text-sand">LEAFSWARE</span>
            </div>
            
            <p className="text-xs text-sand/70 leading-relaxed max-w-sm font-sans">
              Premium 100% natural, biodegradable areca & sal leaf dinnerware. Ethically harvested by tribal communities and precision steam-molded under sanitizing temperatures in West Bengal, India.
            </p>

            <span className="block text-[10px] font-mono text-sand/50 uppercase tracking-widest font-bold">
              NATURAL • SUSTAINABLE • RESPONSIBLE
            </span>
          </div>

          <div className="space-y-3">
            <h5 className="font-serif font-bold text-xs text-sand uppercase tracking-wider">
              Product Catalog Sizing
            </h5>
            <ul className="space-y-2 text-xs text-sand/70 font-mono">
              <li><span className="text-sand font-bold">4"</span> Small Dipping Plate</li>
              <li><span className="text-sand font-bold">6"</span> Dinner Snack Plate</li>
              <li><span className="text-sand font-bold">8"</span> Buffet Appetizer Plate</li>
              <li><span className="text-sand font-bold">10"</span> Big Dining Plate</li>
              <li><span className="text-sand font-bold">12"</span> Large Feast Plate</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="font-serif font-bold text-xs text-sand uppercase tracking-wider">
              Circular Accolades
            </h5>
            <div className="space-y-2.5 text-xs text-sand/75">
              <div className="flex items-start gap-2">
                <Trees className="w-4 h-4 text-sand shrink-0 mt-0.5" />
                <span>Zero Deforestation Process</span>
              </div>
              <div className="flex items-start gap-2">
                <Award className="w-4 h-4 text-sand shrink-0 mt-0.5" />
                <span>Completely Home Compostable</span>
              </div>
              <div className="flex items-start gap-2">
                <Heart className="w-4 h-4 text-sand shrink-0 mt-0.5" />
                <span>Supports Local Leaf Collectors</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Credits block */}
        <div className="border-t border-forest/25 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-sand/50 font-mono">
          <span>© 2026 Leafsware Inc. All rights reserved.</span>
          <div className="flex flex-wrap gap-4 mt-3 sm:mt-0 justify-center">
            <button 
              onClick={() => onNavigate?.("explore")} 
              className="hover:text-sand transition-colors duration-200 cursor-pointer bg-transparent border-0"
            >
              Catalog Sizing
            </button>
            <span className="text-sand/35">|</span>
            <button 
              onClick={() => onNavigate?.("planner")} 
              className="hover:text-sand transition-colors duration-200 cursor-pointer bg-transparent border-0"
            >
              Eco-Advisor AI
            </button>
            <span className="text-sand/35">|</span>
            <button 
              onClick={() => onNavigate?.("about")} 
              className="hover:text-sand transition-colors duration-200 cursor-pointer bg-transparent border-0"
            >
              About Heritage
            </button>
            <span className="text-sand/35">|</span>
            <button 
              onClick={() => onNavigate?.("contact")} 
              className="hover:text-sand transition-colors duration-200 cursor-pointer bg-transparent border-0"
            >
              Contact Us Desk
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
