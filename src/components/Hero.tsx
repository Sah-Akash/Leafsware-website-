import { ArrowRight, Leaf, ShieldAlert, BadgeCheck, Sparkles, Award } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  onCtaclick: (tab: string) => void;
}

export default function Hero({ onCtaclick }: HeroProps) {
  return (
    <section className="relative overflow-hidden py-12 md:py-20 lg:py-24 bg-gradient-to-b from-sand via-sand to-sand-medium/40 border-b border-forest/30">
      {/* Absolute Decorative Leaf Paths */}
      <div className="absolute top-10 right-[-10%] w-[300px] h-[300px] bg-forest/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-[-15%] w-[400px] h-[400px] bg-forest/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-forest/10 border border-forest/30 text-forest px-4 py-1.5 rounded-full text-xs font-mono font-semibold"
            >
              <Sparkles className="w-3.5 h-3.5" /> Eco-friendly Areca & Sal Leaf Dining
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-serif text-earth font-extrabold tracking-tight leading-[1.1]"
            >
              The dining experience that <br />
              <span className="text-forest italic font-normal">returns to nature</span>.
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-base sm:text-lg text-earth/80 max-w-2xl mx-auto lg:mx-0 font-sans leading-relaxed"
            >
              Discover <strong>Leafsware</strong>: pristine plates completely hand-molded from naturally shed Sal leaves. 100% organic, zero tree deforestation, and containing absolutely no plastic films or chemical coatings. Beautifully robust for heavy buffets, hot gravies, and prestigious celebrations.
            </motion.p>

            {/* Quick trust metrics */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-3 gap-3 max-w-md mx-auto lg:mx-0 py-2"
            >
              <div className="bg-sand-medium/60 border border-forest/30 rounded-xl p-3 text-center shadow-xs">
                <span className="block text-2xl font-bold font-serif text-forest leading-tight">100%</span>
                <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-earth/70">Organic Sal</span>
              </div>
              <div className="bg-sand-medium/60 border border-forest/30 rounded-xl p-3 text-center shadow-xs">
                <span className="block text-2xl font-bold font-serif text-forest leading-tight">0%</span>
                <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-earth/70">Tree Cut</span>
              </div>
              <div className="bg-sand-medium/60 border border-forest/30 rounded-xl p-3 text-center shadow-xs">
                <span className="block text-2xl font-bold font-serif text-forest leading-tight">60 Days</span>
                <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-earth/70">Compostable</span>
              </div>
            </motion.div>

            {/* Button trigger container */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <button
                onClick={() => onCtaclick("planner")}
                className="w-full sm:w-auto bg-forest hover:bg-forest-light text-sand font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-2 shadow-md transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
              >
                Plan My Eco Event
                <ArrowRight className="w-5 h-5 animate-pulse" />
              </button>
              
              <button
                onClick={() => onCtaclick("explore")}
                className="w-full sm:w-auto bg-sand border-2 border-forest/40 hover:bg-forest/10 text-earth font-semibold px-8 py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer"
              >
                Inspect Sizes (4" - 12")
              </button>
            </motion.div>

          </div>

          {/* Right Visual Layer column - Realistic Nested Plate Stack Illustration in SVG/CSS */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            
            {/* Visual Title */}
            <div className="text-center font-mono text-[10px] text-forest/70 font-bold uppercase tracking-[0.25em] mb-4">
              Hover to examine plate layering
            </div>

            <div className="relative w-[310px] h-[310px] sm:w-[350px] sm:h-[350px] flex items-center justify-center">
              
              {/* Outer Decorative Circle Ring */}
              <div className="absolute inset-0 border border-dashed border-forest/30 rounded-full animate-spin" style={{ animationDuration: "120s" }} />

              {/* Stack items - Hoverable nested plates with Sal leaf pattern, mimicking the beautiful physical plates */}
              {/* Size 12 Plate - Base */}
              <motion.div 
                whileHover={{ scale: 1.03 }}
                className="absolute w-[290px] h-[290px] rounded-full shadow-lg border border-[#A69372]/40 bg-[#E8DECC] flex flex-col items-center justify-center"
                style={{
                  backgroundImage: "radial-gradient(circle, rgba(232,222,204,0.3) 0%, rgba(200,183,153,0.5) 100%)",
                }}
              >
                {/* Simulated Leaf veins */}
                <div className="absolute inset-2 rounded-full border border-forest/5 opacity-20 pointer-events-none" style={{ backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 15px, #8C6D4F 16px, transparent 17px)" }} />
                
                {/* Plate label at the perimeter */}
                <div className="absolute top-3 text-[9px] font-mono tracking-widest font-bold text-forest/40">
                  12" GRAND BANQUET
                </div>

                {/* Size 10 Plate */}
                <motion.div 
                  whileHover={{ scale: 1.04 }}
                  className="absolute w-[230px] h-[230px] rounded-full shadow-md border border-[#9E8A66]/50 bg-[#E0D4BE] flex flex-col items-center justify-center"
                >
                  <div className="absolute inset-2 rounded-full border border-forest/5 opacity-15 pointer-events-none" style={{ backgroundImage: "repeating-linear-gradient(-30deg, transparent, transparent 12px, #8C6D4F 13px, transparent 14px)" }} />
                  <div className="absolute top-3 text-[8px] font-mono tracking-widest font-bold text-kraft-dark">
                    10" BIG PLATE
                  </div>

                  {/* Size 8 Plate */}
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="absolute w-[170px] h-[170px] rounded-full shadow-md border border-[#917E5B]/60 bg-[#D9CDAD]/90 flex flex-col items-center justify-center"
                  >
                    <div className="absolute inset-2 rounded-full border border-forest/5 opacity-15 pointer-events-none" style={{ backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 10px, #8D7355 11px, transparent 12px)" }} />
                    <div className="absolute top-2 text-[8px] font-mono tracking-widest font-bold text-forest/40">
                      8" BUFFET
                    </div>

                    {/* Size 6 Plate */}
                    <motion.div 
                      whileHover={{ scale: 1.06 }}
                      className="absolute w-[120px] h-[120px] rounded-full shadow-md border border-[#806D4E]/50 bg-[#D5C6A0] flex flex-col items-center justify-center"
                    >
                      <div className="absolute inset-1 rounded-full border border-forest/5 opacity-20 pointer-events-none" style={{ backgroundImage: "repeating-linear-gradient(15deg, transparent, transparent 8px, #7A5F45 9px, transparent 10px)" }} />
                      <div className="absolute top-2 text-[7px] font-mono tracking-widest font-bold text-earth/50">
                        6" SNACK
                      </div>

                      {/* Size 4 Plate */}
                      <motion.div 
                        whileHover={{ scale: 1.08 }}
                        className="absolute w-[75px] h-[75px] rounded-full shadow-sm border border-forest/20 bg-[#C4B78F] flex flex-col items-center justify-center"
                      >
                        <div className="absolute inset-1 rounded-full border border-forest/5 opacity-25 pointer-events-none" style={{ backgroundImage: "repeating-linear-gradient(75deg, transparent, transparent 6px, #422F1D 7px, transparent 8px)" }} />
                        <span className="text-[7px] uppercase font-mono tracking-wider text-forest font-extrabold text-center leading-none">
                          4" DIP
                        </span>
                      </motion.div>

                    </motion.div>

                  </motion.div>

                </motion.div>

              </motion.div>

              {/* Natural Sal Leaf water stamp sticker */}
              <div className="absolute -bottom-4 -right-4 bg-sand border-2 border-forest text-forest px-3 py-2 rounded-xl text-[10px] font-bold font-mono tracking-wider flex items-center gap-1 shadow-md">
                <Award className="w-4 h-4 text-forest animate-pulse" /> RETURN TO NATURE
              </div>
            </div>

            {/* Quick description overlay */}
            <div className="mt-8 flex items-center gap-2 text-xs font-serif text-earth/70 bg-sand-medium border border-forest/30 px-4 py-2.5 rounded-full">
              <Leaf className="w-4 h-4 text-forest-light animate-pulse" />
              <span>Leaves carefully sun-dried, sanitized, and steam-bent</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
