import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Leaf, 
  MapPin, 
  Users, 
  FlameKindling, 
  Compass, 
  Sparkles, 
  ArrowRight, 
  Activity, 
  TrendingUp, 
  Cpu, 
  Handshake, 
  Globe2 
} from "lucide-react";

export default function AboutUs() {
  const [activeRoadmap, setActiveRoadmap] = useState<"current" | "next" | "future">("current");

  const roadmaps = {
    current: {
      title: "Phase 1: Forest Preservation & Empowerment",
      subtitle: "2026 Focus Profile",
      metric: "5,000+ Gatherers Supported",
      progress: 85,
      description: "Establishing 12 fair-trade collection collection yards directly inside Midnapore and Kharagpur forests of West Bengal. Securing direct micro-payments to rural, tribal leaf collectors without middlemen.",
      stats: [
        { label: "Community Income Growth", value: "+30%" },
        { label: "Deforestation Avoided", value: "10,200 Tons" },
        { label: "Steam Sanitized Batch Rate", value: "99.8%" },
      ]
    },
    next: {
      title: "Phase 2: Molecular Organic Resin Barrier",
      subtitle: "2027 Engineering Pipeline",
      metric: "48-Hour Waterproof Seal",
      progress: 60,
      description: "Formulating a 100% organic, edible sunflower wax and plant-resin lacquer to coat our areca plates. This improves structural integrity for long-haul hot catering arrays.",
      stats: [
        { label: "Resilience Duration", value: "+24 Hours" },
        { label: "Paraffin wax replacement", value: "100%" },
        { label: "R&D Bio-testing Standard", value: "EU-Reach Approved" },
      ]
    },
    future: {
      title: "Phase 3: Deep Sea Biotic Logistics",
      subtitle: "2028 - 2030 Global Vision",
      metric: "Zero-Fiber Maritime Containers",
      progress: 35,
      description: "Collaborating with dry-bulk logistics providers to replace classic shrink-wrapped wood pallets with 100% bio-compostable structural carton cases that dissolve harmlessly if lost at sea.",
      stats: [
        { label: "Global Sea Pipeline", value: "8 Ports" },
        { label: "Ocean Microplastic Impact", value: "0.0%" },
        { label: "Storage Density Efficiency", value: "+18%" },
      ]
    }
  };

  const activeData = roadmaps[activeRoadmap];

  return (
    <div id="about-us-container" className="py-16 md:py-24 bg-sand border-b border-forest/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Editorial Heading Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-forest uppercase block">
            — Our Roots & Destiny —
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif text-earth font-bold tracking-tight">
            Designed by Nature, Pressed with Integrity
          </h1>
          <div className="h-1 w-20 bg-forest mx-auto my-3" />
          <p className="text-base text-earth/80 max-w-2xl mx-auto font-sans leading-relaxed">
            Leafsware represents the alignment of advanced thermal-engineering with regional West Bengal heritage. We manufacture organic dinnerware that naturally disintegrates back into agricultural soil.
          </p>
        </div>

        {/* The Heritage & Process Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Detailed Narrative Panel */}
          <div className="space-y-6">
            <span className="text-xs font-mono font-bold tracking-widest text-kraft bg-forest/5 border border-forest/15 px-3 py-1 rounded-full uppercase">
              The Epicenter of Leafware
            </span>
            <h2 className="text-3xl font-serif text-forest font-bold leading-tight">
              Honoring West Bengal’s Tribal Gatherers
            </h2>
            <p className="text-sm text-earth/80 leading-relaxed font-sans">
              Every Leafsware plate begins its life in the broad-leaved deciduous forests of Midnapore. Naturally shed leaves of the <strong>Areca Catechu</strong> palm are collected by hand. No trees are cut, no branches are trimmed, and no natural ecosystems are fractured.
            </p>
            
            <p className="text-sm text-earth/80 leading-relaxed font-sans">
              Once gathered, these pristine leaves undergo high-pressure steam sanitization at 120°C. They are compressed inside clean hydraulic molds using heat, binding the leaf layers into ultra-high density dinnerware. No glues, chemical binding agents, or plastic resins are ever applied.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="bg-sand-medium border border-forest/20 p-4 rounded-xl flex gap-3 text-left">
                <div className="text-forest p-1.5 bg-forest/10 rounded-lg shrink-0 h-fit">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-forest">Fair Trade Living Wages</h4>
                  <p className="text-[11px] text-earth/70 mt-1">Our direct-to-collector supply line double-compensates local tribal women.</p>
                </div>
              </div>

              <div className="bg-sand-medium border border-forest/20 p-4 rounded-xl flex gap-3 text-left">
                <div className="text-forest p-1.5 bg-forest/10 rounded-lg shrink-0 h-fit">
                  <FlameKindling className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-forest">Precision Searing</h4>
                  <p className="text-[11px] text-earth/70 mt-1">100% sterile thermal purification ensures food safety for heavy event dining.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Presentation Accent Card (Wood themed) */}
          <div className="bg-sand-medium border border-forest/30 rounded-3xl p-8 text-left space-y-6 relative overflow-hidden shadow-md">
            <div className="absolute top-0 right-0 w-24 h-24 bg-forest/5 rounded-bl-full pointer-events-none" />
            <span className="text-[10px] font-mono tracking-widest text-kraft uppercase font-bold block">
              ★ CORE PRODUCT CHARTER
            </span>
            
            <div className="space-y-4">
              <div className="border-b border-forest/20 pb-4">
                <span className="font-mono text-[10px] text-forest/70 block">ORGANIC MATERIAL BONDING</span>
                <h3 className="font-serif text-lg font-bold text-forest mt-0.5">100% Free of Adhesives</h3>
                <p className="text-xs text-earth/70 mt-1">Unlike paper or sugarcane plates that rely on synthetic binding layers, our plates utilize the leaf's own structural lignin fiber during high-heat compression.</p>
              </div>

              <div className="border-b border-forest/20 pb-4">
                <span className="font-mono text-[10px] text-forest/70 block">TEMPLE PURITY CERTIFIED</span>
                <h3 className="font-serif text-lg font-bold text-forest mt-0.5">Zero Synthetic Odors</h3>
                <p className="text-xs text-earth/70 mt-1">Ideal for traditional sacred offerings, holy kitchen prasad, and organic farm-to-table food events because there's absolutely no sulfur bleaching.</p>
              </div>

              <div>
                <span className="font-mono text-[10px] text-forest/70 block">SPEED OF REINTEGRATION</span>
                <h3 className="font-serif text-lg font-bold text-forest mt-0.5">Composts In 60 Days</h3>
                <p className="text-xs text-earth/70 mt-1">Completely degrades into carbon-rich topsoil under standard outdoor backyard conditions. Zero microplastics left behind.</p>
              </div>
            </div>
          </div>

        </div>

        {/* Our Vision Statement (Elegant blockquote layout) */}
        <div className="bg-forest text-sand rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden border border-forest-dark shadow-lg">
          <div className="absolute top-[-40px] left-[-40px] text-sand/5 pointer-events-none">
            <Compass className="w-[160px] h-[160px]" />
          </div>
          <div className="max-w-2xl mx-auto space-y-6 relative z-10">
            <Sparkles className="w-8 h-8 text-sand mx-auto animate-pulse" />
            <h3 className="font-serif text-2xl sm:text-3xl font-normal italic leading-relaxed text-sand/90">
              "We envision a global hospitality transition where every plate is as ephemeral as the leaves in autumn – departing without leaving a trace on our oceans."
            </h3>
            <div className="space-y-1">
              <span className="block font-mono text-[10px] tracking-widest uppercase font-extrabold text-sand">LEAFSWARE STRATEGIC BOARD</span>
              <span className="block text-[11px] font-sans text-sand/60">Midnapore Forest Enterprise Council, West Bengal</span>
            </div>
          </div>
        </div>

        {/* Interactive Future Roadmap Visualizer */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono font-bold tracking-[0.2em] text-kraft block">
              DETERMINED HORIZONS
            </span>
            <h2 className="text-3xl font-serif text-forest font-bold">
              The Future of Leafsware Bio-Tech
            </h2>
            <p className="text-xs text-earth/70 max-w-lg mx-auto font-sans">
              Explore our structured developmental roadmap as we expand operations globally while maintaining absolute zero ecological impact.
            </p>
          </div>

          <div className="bg-sand-medium border border-forest/30 rounded-2xl p-6 sm:p-8 space-y-6">
            
            {/* Interactive Timeline Tabs */}
            <div className="flex border-b border-forest/20 pb-1 gap-2 flex-wrap sm:flex-nowrap">
              <button
                onClick={() => setActiveRoadmap("current")}
                className={`flex-1 text-center py-2 px-3 text-xs font-mono font-bold tracking-wider uppercase border-b-2 cursor-pointer transition-all duration-300 ${
                  activeRoadmap === "current"
                    ? "border-forest text-forest bg-forest/5"
                    : "border-transparent text-earth/65 hover:text-forest"
                }`}
              >
                1. Human Co-op (2026)
              </button>
              <button
                onClick={() => setActiveRoadmap("next")}
                className={`flex-1 text-center py-2 px-3 text-xs font-mono font-bold tracking-wider uppercase border-b-2 cursor-pointer transition-all duration-300 ${
                  activeRoadmap === "next"
                    ? "border-forest text-forest bg-forest/5"
                    : "border-transparent text-earth/65 hover:text-forest"
                }`}
              >
                2. Nano wax Seal (2027)
              </button>
              <button
                onClick={() => setActiveRoadmap("future")}
                className={`flex-1 text-center py-2 px-3 text-xs font-mono font-bold tracking-wider uppercase border-b-2 cursor-pointer transition-all duration-300 ${
                  activeRoadmap === "future"
                    ? "border-forest text-forest bg-forest/5"
                    : "border-transparent text-earth/65 hover:text-forest"
                }`}
              >
                3. Sea Cargo (2028-30)
              </button>
            </div>

            {/* Displaying Live Phase Data */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRoadmap}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2"
              >
                <div className="md:col-span-8 space-y-4 text-left">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono tracking-widest text-kraft font-bold block">{activeData.subtitle}</span>
                    <h3 className="font-serif text-xl font-bold text-forest">{activeData.title}</h3>
                  </div>

                  <p className="text-xs text-earth/80 leading-relaxed font-sans">{activeData.description}</p>

                  <div className="space-y-2 pt-2">
                    <div className="flex justify-between items-center text-[11px] font-mono text-forest font-bold">
                      <span>PROJECT DEVELOPMENT PROGRESS</span>
                      <span>{activeData.progress}% Ready</span>
                    </div>
                    <div className="w-full bg-sand rounded-full h-2.5 overflow-hidden border border-forest/15">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${activeData.progress}%` }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="bg-forest h-full rounded-full" 
                      />
                    </div>
                  </div>
                </div>

                <div className="md:col-span-4 bg-sand border border-forest/20 p-5 rounded-xl space-y-4 shrink-0 text-left">
                  <span className="text-[9px] font-mono text-forest/60 tracking-wider uppercase block font-bold">🎯 PHASE PROJECTIONS</span>
                  
                  {activeData.stats.map((stat, sIdx) => (
                    <div key={sIdx} className="border-b border-forest/10 pb-2 last:border-b-0 last:pb-0">
                      <span className="block text-[10px] text-earth/60 font-mono">{stat.label}</span>
                      <span className="block text-lg font-mono font-extrabold text-forest mt-0.5">{stat.value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
}
