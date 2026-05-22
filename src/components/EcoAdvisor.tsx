import React, { useState } from "react";
import { Sparkles, MessageSquare, Trees, Trash2, Droplets, HelpCircle, RefreshCw, Layers, ClipboardCheck, Lightbulb, Calculator, CalendarClock } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { EcoInquiry, EcoPlanResponse } from "../types";

export default function EcoAdvisor() {
  const [eventType, setEventType] = useState<string>("Wedding Feast");
  const [guestCount, setGuestCount] = useState<number>(150);
  const [durationHours, setDurationHours] = useState<number>(4);
  const [mealType, setMealType] = useState<'light' | 'moderate' | 'heavy-buffet' | 'full-course'>("heavy-buffet");
  const [additionalNotes, setAdditionalNotes] = useState<string>("");
  
  const [loading, setLoading] = useState<boolean>(false);
  const [planResult, setPlanResult] = useState<EcoPlanResponse | null>(null);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);

  const eventPresetOptions = [
    "Wedding Feast",
    "Anniversary Party",
    "Temple Offering / Prashad",
    "Corporate Seminar",
    "Outdoor BBQ / Festival",
    "Restaurant Catering"
  ];

  const handleGenerateAdvisorData = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorStatus(null);

    const payload: EcoInquiry = {
      eventType,
      guestCount,
      durationHours,
      mealType,
      additionalNotes
    };

    try {
      const res = await fetch("/api/eco-advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        throw new Error("Advisor service experienced issues compiling the details. Please try again.");
      }

      const data: EcoPlanResponse = await res.json();
      setPlanResult(data);
    } catch (err: any) {
      console.error(err);
      setErrorStatus(err.message || "Unable to calculate sustainability metrics.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="planner" className="py-16 md:py-24 bg-sand border-b border-forest/25 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-forest uppercase block">
            GenAI Ecosystem Toolkit
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-earth font-bold">
            Interactive AI Event Eco-Advisor
          </h2>
          <div className="h-1 w-16 bg-forest mx-auto my-2" />
          <p className="text-sm text-earth/80">
            Tell our smart advisor about your upcoming dining event and get a customized Sal and Areca leaf plate allocation layout and live carbon prevented statistics natively.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left panel: Interactive Configuration Form */}
          <div className="lg:col-span-12 xl:col-span-5 bg-sand-medium border border-forest/30 p-6 rounded-2xl shadow-sm">
            <div className="flex items-center gap-2 mb-6 text-forest">
              <Calculator className="w-5 h-5 text-forest" />
              <h3 className="font-serif text-lg font-bold">Event Matrix Setup</h3>
            </div>

            <form onSubmit={handleGenerateAdvisorData} className="space-y-5">
              
              {/* Event Type selector */}
              <div>
                <label className="block text-xs font-mono font-bold text-forest/70 uppercase tracking-wider mb-2">
                  Event Category:
                </label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full bg-sand border border-forest/30 rounded-lg px-3 py-2 text-sm text-earth focus:border-forest focus:outline-hidden"
                >
                  {eventPresetOptions.map((opt) => (
                    <option key={opt} value={opt} className="bg-sand-medium">{opt}</option>
                  ))}
                </select>
              </div>

              {/* Number of Guests Slider */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-mono font-bold text-forest/70 uppercase tracking-wider">
                    Total Guest Count:
                  </label>
                  <span className="text-xs font-mono font-bold text-forest bg-forest/10 border border-forest/20 px-2 py-0.5 rounded-xs">
                    {guestCount} Guests
                  </span>
                </div>
                <input
                  type="range"
                  min="25"
                  max="500"
                  step="25"
                  value={guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="w-full h-1 bg-sand border-forest/20 rounded-lg appearance-none cursor-pointer accent-forest-light"
                />
                <div className="flex justify-between text-[10px] font-mono text-earth/50 mt-1">
                  <span>25 Guests</span>
                  <span>250</span>
                  <span>500 Guests</span>
                </div>
              </div>

              {/* Duration and Meal styles */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-bold text-forest/70 uppercase tracking-wider mb-1.5">
                    Duration Hours:
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="12"
                    value={durationHours}
                    onChange={(e) => setDurationHours(Number(e.target.value))}
                    className="w-full bg-sand border border-forest/30 rounded-lg px-3 py-2 text-sm text-earth focus:border-forest focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono font-bold text-forest/70 uppercase tracking-wider mb-1.5">
                    Dining Style:
                  </label>
                  <select
                    value={mealType}
                    onChange={(e) => setMealType(e.target.value as any)}
                    className="w-full bg-sand border border-forest/30 rounded-lg px-3 py-2 text-sm text-earth focus:border-forest focus:outline-hidden"
                  >
                    <option value="light" className="bg-sand-medium">Light snacks</option>
                    <option value="moderate" className="bg-sand-medium">Moderate buffet</option>
                    <option value="heavy-buffet" className="bg-sand-medium">Heavy buffet dinner</option>
                    <option value="full-course" className="bg-sand-medium">Traditional full-course</option>
                  </select>
                </div>
              </div>

              {/* Special Catering notes */}
              <div>
                <label className="block text-xs font-mono font-bold text-forest/70 uppercase tracking-wider mb-1.5">
                  Dining Menu / Special Notes:
                </label>
                <textarea
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  placeholder="e.g. Traditional wedding ceremony serving heavy curries, dynamic liquid starters, ice-creams, and dessert cakes..."
                  rows={3}
                  className="w-full bg-sand border border-forest/30 rounded-lg px-3 py-2 text-sm text-earth placeholder-earth/40 focus:border-forest focus:outline-hidden"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-forest hover:bg-forest-light disabled:bg-sand-medium text-sand font-bold py-3 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Calculating Eco Impact...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 animate-pulse" />
                    AI Calculate Carbon Avoided
                  </>
                )}
              </button>

            </form>

            <div className="mt-4 pt-4 border-t border-forest/20 text-[10px] font-mono text-earth/50 text-center">
              Powered by Google Gemini GenAI • Secure full-stack calculations 
            </div>
          </div>

          {/* Right panel: Result Output Display area */}
          <div className="lg:col-span-12 xl:col-span-7 h-full">
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-sand-medium border border-forest/30 rounded-2xl p-10 flex flex-col items-center justify-center text-center h-full min-h-[350px]"
                >
                  <RefreshCw className="w-12 h-12 text-forest animate-spin mb-4" style={{ animationDuration: '3s' }} />
                  <h4 className="font-serif text-lg font-bold text-earth mb-2">Analyzing Circular Economy Savings</h4>
                  <p className="text-xs text-earth/70 max-w-sm leading-relaxed">
                    Estimating optimal sizes, cartons packing boxes packaging, avoiding water loss and plastic micro-particles landfill.
                  </p>
                </motion.div>
              ) : errorStatus ? (
                <motion.div
                  key="error"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-red-950/40 border border-red-900/40 text-red-100 rounded-2xl p-8 flex flex-col items-center justify-center text-center h-full min-h-[350px]"
                >
                  <CalendarClock className="w-12 h-12 text-red-400 mb-3" />
                  <h4 className="font-bold text-base mb-1">Advisor calculation failed</h4>
                  <p className="text-xs text-red-100/70 max-w-sm mb-4">
                    {errorStatus}
                  </p>
                  <button onClick={handleGenerateAdvisorData} className="px-4 py-2 bg-red-900/40 hover:bg-red-900/60 text-red-100 rounded-lg text-xs font-semibold">
                    Retry calculation
                  </button>
                </motion.div>
              ) : planResult ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 h-full"
                >
                  {/* Part 1: Environmental dashboard (Large Metrics style) */}
                  <div className="bg-forest border border-forest/30 text-sand p-6 rounded-2xl shadow-md space-y-4">
                    <div className="flex items-center justify-between border-b border-sand/10 pb-3">
                      <div>
                        <span className="text-[10px] uppercase font-mono tracking-widest text-sand/80 font-bold">
                          Ecosystem Conservation Gains
                        </span>
                        <h4 className="font-serif text-lg font-extrabold text-sand mt-1">
                          Environmental Savings Metrics
                        </h4>
                      </div>
                      <span className="text-xs bg-forest-dark text-sand px-3 py-1 rounded-full border border-sand/10 font-mono">
                        {planResult.totalPlatesNeeded} Total Plates
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-forest-dark/40 rounded-xl p-3 text-center border border-sand/10">
                        <Trash2 className="w-5 h-5 text-sand mx-auto mb-1.5" />
                        <span className="block text-xl font-mono font-bold text-sand">
                          {(planResult.environmentalImpact.plasticAvoidedGrams / 1000).toFixed(1)}kg
                        </span>
                        <span className="text-[9px] font-mono tracking-wider text-sand/70 block">Plastic Avoided</span>
                      </div>

                      <div className="bg-forest-dark/40 rounded-xl p-3 text-center border border-sand/10">
                        <Trees className="w-5 h-5 text-sand mx-auto mb-1.5" />
                        <span className="block text-xl font-mono font-bold text-sand">
                          {planResult.environmentalImpact.co2SavedKg.toFixed(1)}kg
                        </span>
                        <span className="text-[9px] font-mono tracking-wider text-sand/70 block">Carbon Saved</span>
                      </div>

                      <div className="bg-forest-dark/40 rounded-xl p-3 text-center border border-sand/10">
                        <Droplets className="w-5 h-5 text-sand mx-auto mb-1.5" />
                        <span className="block text-xl font-mono font-bold text-sand">
                          {planResult.environmentalImpact.waterSavedLiters.toFixed(0)}L
                        </span>
                        <span className="text-[9px] font-mono tracking-wider text-sand/70 block">Water Conserved</span>
                      </div>
                    </div>

                    <p className="text-xs text-sand/90 leading-relaxed italic font-sans py-1">
                      "{planResult.environmentalImpact.narrative}"
                    </p>
                  </div>

                  {/* Part 2: Plate distribution recommendations */}
                  <div className="bg-sand-medium border border-forest/30 rounded-2xl p-6 shadow-xs space-y-4">
                    <div className="flex items-center gap-2 border-b border-forest/20 pb-2">
                      <Layers className="w-5 h-5 text-forest" />
                      <h4 className="font-serif text-sm font-extrabold text-earth">
                        Recommended Plate Stack Split
                      </h4>
                    </div>

                    <div className="space-y-3.5">
                      {planResult.sizeBreakdown.map((item, idx) => (
                        <div key={idx} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                             <span className="font-semibold text-earth">{item.size}</span>
                             <span className="font-mono text-xs font-bold text-forest bg-forest/10 border border-forest/20 px-2 py-0.5 rounded-sm animate-pulse">
                               {item.count} Plates
                             </span>
                          </div>
                          {/* Progress bar to visual count */}
                          <div className="w-full bg-sand rounded-full h-1.5 overflow-hidden border border-forest/10">
                            <div 
                              className="bg-forest h-full" 
                              style={{ width: `${Math.min(100, (item.count / planResult.totalPlatesNeeded) * 100)}%` }}
                            />
                          </div>
                          <span className="block text-[11px] text-earth/65">
                            Usage: {item.purpose}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Part 3: Package cartons packing choices & Tips split */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Packing recommendation Box */}
                    <div className="bg-sand-medium border border-forest/30 rounded-2xl p-5 shadow-xs space-y-3">
                      <h5 className="font-serif font-bold text-xs text-earth uppercase tracking-wider flex items-center gap-1.5">
                        📦 Cartons Package Matrix
                      </h5>
                      <div className="space-y-2">
                        {planResult.packageRecommendation.map((pack, idx) => (
                          <div key={idx} className="bg-sand p-2.5 rounded-lg border border-forest/20 flex justify-between items-center text-xs">
                            <div>
                              <span className="block font-bold text-forest">{pack.packageName}</span>
                              <span className="text-[10px] text-earth/60 line-clamp-1">{pack.estimatedCostFeedback}</span>
                            </div>
                            <span className="font-mono font-extrabold text-forest bg-forest/10 border border-forest/20 px-2 py-1 rounded-md">
                              x{pack.boxCount}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Pro Tips Box */}
                    <div className="bg-sand-medium border border-forest/30 rounded-2xl p-5 shadow-xs space-y-3">
                      <h5 className="font-serif font-bold text-xs text-earth uppercase tracking-wider flex items-center gap-1.5">
                        🌿 Leaf Performance Tips
                      </h5>
                      <div className="space-y-2">
                        {planResult.proTips.slice(0, 2).map((tip, idx) => (
                          <div key={idx} className="flex gap-2 text-[11px] text-earth/80">
                            <Lightbulb className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                            <span>{tip}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Part 4: Actionable zero-waste composting steps */}
                  <div className="bg-sand-medium border border-forest/30 rounded-2xl p-5 shadow-xs space-y-3">
                    <h5 className="font-serif font-bold text-xs text-forest uppercase tracking-wider flex items-center gap-1.5">
                      ♻️ Venue Zero-Waste Setup Protocol
                    </h5>
                    <div className="space-y-2.5">
                      {planResult.sustainabilityGuide.map((g, idx) => (
                        <div key={idx} className="flex gap-3 text-xs text-earth/85 leading-relaxed">
                          <div className="font-mono text-forest bg-forest/10 border border-forest/20 w-5 h-5 rounded-full flex items-center justify-center font-bold shrink-0">
                            {idx + 1}
                          </div>
                          <span>{g}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-sand-medium border border-dashed border-forest/30 rounded-2xl p-10 flex flex-col items-center justify-center text-center h-full min-h-[400px]"
                >
                  <div className="relative mb-4">
                    <div className="w-14 h-14 bg-forest/10 border border-forest/20 text-forest rounded-full flex items-center justify-center">
                      <Trees className="w-8 h-8" />
                    </div>
                    <Sparkles className="w-5 h-5 text-forest absolute -top-1 -right-1 animate-pulse" />
                  </div>
                  <h4 className="font-serif text-lg font-bold text-earth mb-2">Sustainable Calculator Console</h4>
                  <p className="text-xs text-earth/70 max-w-sm leading-relaxed mb-6">
                    Enter your hospitality or event details on the left, and let Google's Gemini models evaluate the perfect plate configuration and live carbon savings.
                  </p>
                  <div className="text-[10px] font-mono text-forest uppercase tracking-wider border border-forest/30 px-3 py-1.5 rounded-full flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-forest rounded-full animate-ping" />
                    Interactive Full-Stack AI Node Live
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
