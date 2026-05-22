import { useState } from "react";
import { ListFilter, Sparkles, Check, Heart, HelpCircle, Flame, Droplets, Leaf } from "lucide-react";
import { motion } from "motion/react";
import { PlateSize } from "../types";

export default function SizingShowcase() {
  const [selectedSize, setSelectedSize] = useState<string>("10inch");
  const [viewMode, setViewMode] = useState<"scale" | "assembly">("assembly");

  const plates: PlateSize[] = [
    {
      id: "4inch",
      name: "4\" Small Tasting Plate",
      sizeInch: 4,
      description: "Delicate and shallow, engineered specifically for dipping sauces, pickles, personal mouth fresheners, or high-end single bite amuse-bouche.",
      recommendedFor: ["Dipping Sauces", "Indian Saffron Pickles", "Gourmet Mint Caviar", "Wasabi & Soy Condiments"],
      imagePlaceholderColor: "bg-[#D9C4A1]",
      features: ["Leakproof for oils & vinegars", "Stackable up to 80 units", "Pure compressed Areca leaf"]
    },
    {
      id: "6inch",
      name: "6\" Dinner / Snack / Dessert Plate",
      sizeInch: 6,
      description: "Our absolute bestseller for sweets. Perfectly holds cake slices, cookies, dynamic high-tea snacks, or holy temple daily offerings (Prashad).",
      recommendedFor: ["Wedding Cakes", "Assorted Confectioneries", "Salads", "Morning Breakfast Starters"],
      imagePlaceholderColor: "bg-[#D3C19C]",
      features: ["Microwave safe (45s on high)", "Elegant medium ridge rim", "Zero food transfers"]
    },
    {
      id: "8inch",
      name: "8\" Buffet / Appetizer Plate",
      sizeInch: 8,
      description: "A solid mid-tier size fitting high-tea celebrations, heavy pastries, starters, dynamic catered events, or family morning brunches.",
      recommendedFor: ["Heavy Hors D'oeuvres", "Club Sandwiches", "Piping Hot Dim Sums", "Pasta Starters"],
      imagePlaceholderColor: "bg-[#CBBBA0]",
      features: ["Lightweight, high tensile strength", "Withstands hot gravy oils", "Handmade wood moldings"]
    },
    {
      id: "10inch",
      name: "10\" Big Dinner Plate",
      sizeInch: 10,
      description: "The classic dining plate fitting formal buffet lunches, catering services, corporate dinners, or modern sustainable restaurants.",
      recommendedFor: ["Solid Dinner Entrées", "Rice Varieties", "Spiced Curries with Gravy", "Temples Grand Meals"],
      imagePlaceholderColor: "bg-[#C4B497]",
      features: ["Exceptional load capacity", "Heat insulated underside", "Rich embossed leaf grain texture"]
    },
    {
      id: "12inch",
      name: "12\" Extra Large Feast Plate",
      sizeInch: 12,
      description: "Made for the ultimate grand feast. Built thick to handle multi-cuisine catering, complex heavy wedding banquets, and heavy food portions.",
      recommendedFor: ["Grand Royal Banquets", "Multi-Course Feasts", "Indian Thali / Biryani Meals", "Heavy Catering Buffets"],
      imagePlaceholderColor: "bg-[#BCAB8F]",
      features: ["Sturdiest 2.5mm rim thickness", "Never bends under weight", "Ultimate luxury eco experience"]
    }
  ];

  const currentPlate = plates.find((p) => p.id === selectedSize) || plates[3];
  const selectedPlateIndex = plates.findIndex((p) => p.id === selectedSize);
  const stackPlates = plates.slice(selectedPlateIndex).reverse();

  return (
    <section id="explore" className="py-16 md:py-24 bg-sand border-b border-forest/20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-forest block">
            Leafsware Range
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-earth font-bold">
            Available Sizes to Match Every Occasion
          </h2>
          <div className="h-1 w-16 bg-forest mx-auto my-2" />
          <p className="text-sm text-earth/80">
            From dipping sauces to grand multi-cuisine marriage banquets, Leafsware provides beautiful heat-pressed leaf dinnerware with architectural stability.
          </p>
        </div>

        {/* Dynamic Selector Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left panel: Quick Plate Buttons list */}
          <div className="lg:col-span-5 flex flex-col justify-start space-y-3">
            <span className="font-mono text-[10px] text-forest/70 font-extrabold uppercase tracking-[0.2em] mb-1">
              Select Plate Sizing
            </span>
            {plates.map((plate) => (
              <button
                key={plate.id}
                onClick={() => setSelectedSize(plate.id)}
                className={`w-full group text-left px-5 py-4 rounded-xl border transition-all duration-300 flex items-center justify-between cursor-pointer ${
                  selectedSize === plate.id
                    ? "bg-forest border-forest text-sand shadow-md scale-[1.01]"
                    : "bg-sand border-forest/30 hover:border-forest text-earth hover:bg-sand-medium/40"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-bold ${
                    selectedSize === plate.id ? "bg-sand text-forest" : "bg-forest/10 text-forest"
                  }`}>
                    {plate.sizeInch}"
                  </div>
                  <div>
                    <div className="text-sm font-bold tracking-tight font-sans">
                      {plate.name.split(" ")[1]} {plate.name.split(" ")[2] || "Plate"}
                    </div>
                    <div className={`text-[11px] ${selectedSize === plate.id ? "text-sand/80" : "text-earth/60"}`}>
                      Sizes: {plate.sizeInch} Inch Diameter
                    </div>
                  </div>
                </div>
                <div className={`text-xs font-semibold px-2 py-1 rounded-sm uppercase font-mono tracking-wider ${
                  selectedSize === plate.id ? "bg-[#FAF7F2]/10 text-sand" : "bg-forest/10 text-forest"
                }`}>
                  Info
                </div>
              </button>
            ))}

            {/* Custom Sizing Sticker */}
            <div className="bg-sand-medium border border-forest/30 rounded-xl p-4 flex items-center gap-3 mt-3">
              <Sparkles className="w-5 h-5 text-forest" />
              <div className="text-xs">
                <span className="font-bold text-forest">Custom Sizing Available: </span> Need customized shapes, partitioning, or event branding? <button onClick={() => {
                  const el = document.getElementById("contact");
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }} className="underline font-bold text-forest cursor-pointer hover:text-forest-light">Contact us immediately</button>.
              </div>
            </div>
          </div>

          {/* Right panel: Active size details visual card */}
          <div className="lg:col-span-7">
            <motion.div
              layoutId="plateDetails"
              className="bg-sand-medium border border-forest/30 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex items-center justify-between border-b border-forest/30 pb-4 mb-6">
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-forest">
                      Leafsware Premium Standards
                    </span>
                    <h3 className="text-2xl font-serif font-extrabold text-earth mt-1">
                      {currentPlate.name}
                    </h3>
                  </div>
                  <div className="text-3xl font-serif text-forest bg-sand border border-forest/30 w-16 h-16 rounded-full flex items-center justify-center font-bold">
                    {currentPlate.sizeInch}"
                  </div>
                </div>

                <p className="text-sm text-earth/85 leading-relaxed mb-6 font-sans">
                  {currentPlate.description}
                </p>

                {/* Grid features */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <span className="block font-mono text-[10px] text-forest/70 uppercase font-bold tracking-wider mb-2">
                      Perfect For:
                    </span>
                    <ul className="space-y-2">
                      {currentPlate.recommendedFor.map((rec, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-earth/95">
                          <Check className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <span className="block font-mono text-[10px] text-forest/70 uppercase font-bold tracking-wider mb-2">
                      Material Quality:
                    </span>
                    <ul className="space-y-2">
                      {currentPlate.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-earth/95">
                          <Check className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Graphical simulation of active size on a table */}
              <div className="bg-sand border border-forest/20 rounded-xl p-4 sm:p-6 flex flex-col items-center justify-center mt-4">
                
                {/* Mode Selector Tabs */}
                <div className="flex bg-sand-medium border border-forest/20 p-1 rounded-full mb-6 w-full max-w-xs relative z-20">
                  <button
                    type="button"
                    onClick={() => setViewMode("scale")}
                    className={`flex-1 text-center py-1.5 px-3 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                      viewMode === "scale"
                        ? "bg-forest text-sand shadow-xs"
                        : "text-forest/70 hover:text-forest hover:bg-forest/5"
                    }`}
                  >
                    Size Comparison
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("assembly")}
                    className={`flex-1 text-center py-1.5 px-3 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                      viewMode === "assembly"
                        ? "bg-forest text-sand shadow-xs"
                        : "text-forest/70 hover:text-forest hover:bg-forest/5"
                    }`}
                  >
                    Assembly Stack
                  </button>
                </div>

                {viewMode === "scale" ? (
                  <div className="w-full flex flex-col items-center justify-center min-h-[220px]">
                    <span className="text-[9px] font-mono tracking-widest text-forest/70 mb-4 block">Visual Scale Comparison</span>
                    <div className="relative w-44 h-44 rounded-full bg-sand-medium/40 border border-dashed border-forest/30 flex items-center justify-center shadow-xs">
                      
                      {/* Table Plate Area */}
                      <motion.div
                        animate={{ scale: currentPlate.sizeInch / 12 }}
                        transition={{ type: "spring", stiffness: 100, damping: 15 }}
                        className="w-40 h-40 rounded-full border border-forest/35 shadow-md bg-sand-medium flex items-center justify-center relative overflow-hidden"
                      >
                        <div className="absolute inset-1 rounded-full border border-forest/5 opacity-20" style={{ backgroundImage: "repeating-linear-gradient(41deg, transparent, transparent 10px, #886C4B 11px, #7E6545 12px, transparent 13px)" }} />
                        <span className="relative z-10 font-mono text-[9px] font-bold text-sand bg-forest/90 px-1.5 py-0.5 rounded-sm">
                          {currentPlate.sizeInch}" Scale
                        </span>
                      </motion.div>

                      {/* Standard Cup placeholder on side */}
                      <div className="absolute -top-1 -right-1 w-10 h-10 rounded-full bg-forest border border-forest/30 flex items-center justify-center text-[7px] font-mono text-sand">
                        Cup
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="w-full flex flex-col items-center justify-center min-h-[220px]">
                    <span className="text-[9px] font-mono tracking-widest text-forest/70 mb-1 block">Dynamic Assembly Stack</span>
                    <p className="text-[10px] text-earth/70 text-center max-w-sm mb-6 font-sans">
                      Demonstrates how plates nest snuggly together. Click sizing options on the left to stack layers.
                    </p>
                    
                    {/* Concentric / Layered stacking container */}
                    <div className="relative w-full h-44 flex items-end justify-center pb-4 select-none">
                      <div className="absolute bottom-2 w-52 h-10 bg-forest/5 rounded-full filter blur-md" />
                      
                      {stackPlates.map((plate, index) => {
                        const styleScale = plate.sizeInch / 12;
                        const isSelected = plate.id === selectedSize;
                        
                        return (
                          <motion.div
                            key={plate.id}
                            initial={{ y: -200, opacity: 0, scale: styleScale * 0.7 }}
                            animate={{ 
                              y: index * -15, // Stack upwards using staggered visual layout
                              opacity: 1,
                              scale: styleScale,
                            }}
                            transition={{
                              type: "spring",
                              stiffness: 130,
                              damping: 14,
                              delay: index * 0.07
                            }}
                            className={`absolute rounded-full border-2 transition-all duration-300 flex flex-col items-center justify-center shadow-lg ${
                              isSelected 
                                ? "border-forest bg-kraft shadow-forest/10" 
                                : "border-forest/40 bg-sand-medium"
                            }`}
                            style={{
                              width: "210px",
                              height: "90px",
                              zIndex: 10 + index,
                            }}
                          >
                            {/* Wood fiber texture layer */}
                            <div 
                              className="absolute inset-1 rounded-full border border-forest/5 opacity-25" 
                              style={{ 
                                backgroundImage: "repeating-linear-gradient(41deg, transparent, transparent 10px, #886C4B 11px, #7E6545 12px, transparent 13px)" 
                              }} 
                            />
                            
                            {/* Nested heat-pressed plate inner indentation */}
                            <div className="absolute w-[85%] h-[80%] rounded-full bg-sand-medium/20 border border-dashed border-forest/10 flex items-center justify-center">
                              <span className={`font-mono text-[9px] font-extrabold px-2 py-0.5 rounded border ${
                                isSelected 
                                  ? "bg-forest text-sand border-forest" 
                                  : "bg-sand/90 text-forest border-forest/20"
                              }`}>
                                {plate.sizeInch}" Plate {isSelected ? "★" : ""}
                              </span>
                            </div>
                            
                            {/* Plate rim depth shadow overlay */}
                            <div className="absolute bottom-0 inset-x-0 h-2.5 bg-gradient-to-t from-black/5 to-transparent pointer-events-none rounded-b-full" />
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                )}
                
                {/* Durability attributes */}
                <div className="grid grid-cols-2 gap-4 w-full mt-5 border-t border-forest/20 pt-3 text-center">
                  <div className="flex items-center gap-1.5 justify-center">
                    <Flame className="w-3.5 h-3.5 text-forest" />
                    <span className="text-[10px] font-mono text-earth/80">Oven Safe</span>
                  </div>
                  <div className="flex items-center gap-1.5 justify-center">
                    <Droplets className="w-3.5 h-3.5 text-forest" />
                    <span className="text-[10px] font-mono text-earth/80">Leakproof</span>
                  </div>
                </div>
              </div>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
