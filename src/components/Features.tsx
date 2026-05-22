import { ShieldCheck, Package, Trees, Award, Heart, CheckCircle2, ShoppingBag, Eye, Zap, HelpCircle } from "lucide-react";
import { motion } from "motion/react";

export default function Features() {
  const coreValues = [
    {
      title: "100% Natural",
      sub: "Sal leaves individually picked by forest artisans in West Bengal.",
      icon: <Trees className="w-6 h-6 text-forest" />,
      desc: "We use no synthetic chemical additives, zero coloring, and zero pulping engines. Plain naturally shed fallen leaves pressed clean."
    },
    {
      title: "Completely Compostable",
      sub: "Returns entirely back into nature.",
      icon: <Award className="w-6 h-6 text-forest" />,
      desc: "Leafsware plates break down organically within 60 to 90 days. Ideal for crop fertilization or simple farmyard composting."
    },
    {
      title: "Chemical Free",
      sub: "Absence of toxic polymers.",
      icon: <ShieldCheck className="w-6 h-6 text-forest" />,
      desc: "Traditional disposable paper plates contain a hidden polyethylene waterproof lining. Leafsware contains absolutely zero plastics or waxes."
    },
    {
      title: "Food Safe Certified",
      sub: "Safe for piping hot & frozen foods.",
      icon: <CheckCircle2 className="w-6 h-6 text-forest" />,
      desc: "Approved for hot soups, heavy gravies, spicy curry oils, and chilled desserts without losing structural firmness."
    }
  ];

  const packingOptions = [
    { count: 25, label: "Hygienic Bundles", desc: "Perfect for brief garden luncheons, family picnics, or private weekend high-tea gatherings." },
    { count: 50, label: "Standard Celebration", desc: "Our mid-tier stack perfectly fitting corporate seminars, temples daily offerings, and active anniversaries." },
    { count: 100, label: "Grand Feast Wholesale", desc: "The ultimate carton packaging. Maximum transit protection for heavy weddings and full-scale catering feasts.", isPromo: true }
  ];

  const cartonFeatures = [
    { title: "Sustainable Kraft Fiber", desc: "Constructed of certified sustainable, robust cardboard needing zero plastic wrapping wrappers." },
    { title: "Keeps Plates Hygienic", desc: "Moisture-resistant inside barriers defend each stack against transit dust and outside elements." },
    { title: "Double Flute Corner Pillars", desc: "Reinforced load walls protect plate contours from crushing under storage stacking." },
    { title: "Catering-Ready Carry Rail", desc: "Integrated tuck hand rail handles for swift catering distribution on hectic event days." }
  ];

  return (
    <section id="packaging" className="py-16 md:py-24 bg-sand border-b border-forest/20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Product Values */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-forest block">
            Crafted with Care
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-earth font-bold">
            Pure Natural Foundations
          </h2>
          <div className="h-1 w-16 bg-forest mx-auto my-2" />
          <p className="text-sm text-earth/80">
            A breakdown of why premium Leafsware plates lead the industry in organic safety and design integrity.
          </p>
        </div>

        {/* 2x2 grid for coreValues */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {coreValues.map((val, idx) => (
            <div key={idx} className="bg-sand-medium border border-forest/25 border-l-4 border-l-forest p-6 rounded-r-2xl transition-all duration-300 hover:bg-sand-medium/80 shadow-xs flex gap-4">
              <div className="bg-sand p-3 h-12 w-12 rounded-xl flex items-center justify-center shadow-xs border border-forest/30 select-none shrink-0">
                {val.icon}
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-forest font-serif">{val.title}</h3>
                <span className="text-xs font-mono text-forest/70 block">{val.sub}</span>
                <p className="text-xs leading-relaxed text-earth/80 mt-1">{val.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Section Heading: Packing Options */}
        <div id="packing-options-view" className="bg-sand-medium border border-forest/30 rounded-3xl p-6 sm:p-10 mb-20">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-[10px] uppercase font-mono tracking-widest font-bold text-forest">
              Packing Structures
            </span>
            <h3 className="text-2xl font-serif text-earth font-extrabold">
              Wholesale Delivery Options
            </h3>
            <p className="text-xs text-earth/75">
              Pragmatic packages suited to both domestic backyard barbecues and grand high-volume events.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packingOptions.map((pack) => (
              <div 
                key={pack.count} 
                className={`rounded-2xl p-6 relative border transition-all duration-300 ${
                  pack.isPromo 
                    ? "bg-sand border-forest shadow-md scale-[1.02]" 
                    : "bg-sand border-forest/30 hover:border-forest text-earth"
                }`}
              >
                {pack.isPromo && (
                  <span className="absolute -top-3 right-6 bg-forest text-sand text-[9px] uppercase font-mono tracking-widest font-bold px-2.5 py-1 rounded-full animate-pulse">
                    Best Value
                  </span>
                )}
                
                <div className="text-center pb-4 mb-4 border-b border-forest/20">
                  <span className="text-[11px] uppercase font-mono tracking-wider text-forest/70 block">
                    Sal Leaf Plates Bundle
                  </span>
                  <div className="text-4xl font-serif font-extrabold text-forest mt-1">
                    {pack.count}
                  </div>
                  <span className="text-xs font-mono text-earth/70">Pieces per Carton</span>
                </div>

                <div className="space-y-2 text-center">
                  <h4 className="text-sm font-bold text-earth">{pack.label}</h4>
                  <p className="text-xs text-earth/70 leading-relaxed">
                    {pack.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Packaging Box features */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Cardboard Visual Block */}
          <div className="lg:col-span-5 bg-sand-medium border border-forest/30 rounded-3xl p-8 text-center space-y-6 relative overflow-hidden">
            <div className="absolute top-[-30px] right-[-30px] w-32 h-32 bg-forest/5 rounded-full pointer-events-none" />
            
            <div className="flex items-center justify-center mx-auto bg-forest text-sand w-12 h-12 rounded-full shadow-md">
              <Package className="w-6 h-6" />
            </div>

            <div className="space-y-2">
              <h4 className="text-lg font-serif font-extrabold text-earth uppercase tracking-wider text-forest">
                Heavy Protective Carton
              </h4>
              <span className="text-[10px] font-mono tracking-[0.25em] text-forest uppercase font-bold block">
                BOX DESIGN (All Sides)
              </span>
            </div>

            <p className="text-xs text-earth/80 font-sans leading-relaxed">
              Our award-winning cardboard packaging box design requires no adhesive tapes or plastic shrink membranes. Engineered using high-bursting sustainable Kraft fiber to safely withstand long-distance shipping and stacking.
            </p>

            <div className="border border-forest/35 rounded-xl p-3 bg-sand text-left space-y-1">
              <span className="block text-[8px] font-mono text-forest uppercase font-bold tracking-widest leading-none">Box Markings:</span>
              <span className="block text-[10px] font-sans text-earth/95 font-medium">Keep Dry • Keep Away from Moisture • Store in Cool Dry Place</span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-mono font-bold text-forest uppercase tracking-wider block">
                Engineering Benefits
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif text-earth font-extrabold mt-1">
                Box Protection Specifications
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {cartonFeatures.map((c, idx) => (
                <div key={idx} className="bg-sand-medium border border-forest/20 p-4 rounded-xl flex gap-3">
                  <div className="text-xs font-serif font-bold text-forest bg-forest/10 border border-forest/30 w-6 h-6 rounded-full flex items-center justify-center shrink-0">
                    {idx + 1}
                  </div>
                  <div className="space-y-0.5">
                    <h5 className="text-xs font-bold text-earth">{c.title}</h5>
                    <p className="text-[11px] text-earth/70 leading-relaxed">{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
