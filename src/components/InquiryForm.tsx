import React, { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle, PackageOpen, HelpCircle, FileCheck, RefreshCw, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SavedInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  sizeRequested: string;
  estimatedCount: number;
  packageCount: number;
  dateStr: string;
  status: string;
}

export default function InquiryForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [sizeRequested, setSizeRequested] = useState("10\" Big Plate");
  const [estimatedCount, setEstimatedCount] = useState(250);
  const [specialSpecification, setSpecialSpecification] = useState("");

  const [submitted, setSubmitted] = useState(false);
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>([]);

  // Load old inquiries from localStorage for realistic continuity
  useEffect(() => {
    const historical = localStorage.getItem("leafswareInquiries");
    if (historical) {
      try {
        setSavedInquiries(JSON.parse(historical));
      } catch (err) {
        console.error("Storage load issues:", err);
      }
    }
  }, []);

  const handleInquirySubmission = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !address) return;

    const newInquiry: SavedInquiry = {
      id: "LW-" + Math.floor(1000 + Math.random() * 9000),
      name,
      email,
      phone: phone || "N/A",
      address,
      sizeRequested,
      estimatedCount,
      packageCount: Math.ceil(estimatedCount / 50),
      dateStr: new Date().toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }),
      status: "Pricing Calculation Approved"
    };

    const updated = [newInquiry, ...savedInquiries];
    setSavedInquiries(updated);
    localStorage.setItem("leafswareInquiries", JSON.stringify(updated));

    setSubmitted(true);
    
    // Reset specific parts of inputs
    setName("");
    setEmail("");
    setPhone("");
    setAddress("");
    setSpecialSpecification("");
  };

  const handleClearInquiry = (id: string) => {
    const filtered = savedInquiries.filter((item) => item.id !== id);
    setSavedInquiries(filtered);
    localStorage.setItem("leafswareInquiries", JSON.stringify(filtered));
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-sand border-b border-forest/20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-forest block">
            Direct Trade Channels
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-earth font-bold">
            Request Wholesale Quotations
          </h2>
          <div className="h-1 w-16 bg-forest mx-auto my-2" />
          <p className="text-sm text-earth/80">
            We supply hotels, large catering concerns, temples, and marriage planners. Submit your desired plate sizes to trigger immediate custom bulk pricing feedback.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left panel: Information Blocks & Saved Quotes Tracker */}
          <div className="lg:col-span-12 xl:col-span-4 space-y-6">
            
            <div className="bg-sand-medium border border-forest/30 p-6 rounded-2xl space-y-4">
              <h4 className="font-serif text-sm font-extrabold text-forest uppercase tracking-wider">
                Leafsware HQ Contact
              </h4>
              <p className="text-xs text-earth/70 leading-relaxed">
                Our central production facility and leaf drying kilns are located in West Bengal, India. We maintain seamless container shipping pipelines worldwide.
              </p>

              <div className="space-y-3 pt-2 text-xs">
                <div className="flex items-center gap-3 text-earth">
                  <MapPin className="w-4 h-4 text-forest shrink-0" />
                  <span>Kharagpur, Midnapore, West Bengal, India</span>
                </div>
                <div className="flex items-center gap-3 text-earth">
                  <Mail className="w-4 h-4 text-forest shrink-0" />
                  <span className="underline">wholesale@leafsware.com</span>
                </div>
                <div className="flex items-center gap-3 text-earth">
                  <Phone className="w-4 h-4 text-forest shrink-0" />
                  <span>+91 XXXXX XXXXX (Trade Inquiry Line)</span>
                </div>
              </div>
            </div>

            {/* Inquiries Dashboard block */}
            <div className="bg-sand-medium border border-forest/30 p-6 rounded-2xl space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-serif text-sm font-extrabold text-earth uppercase tracking-wider">
                  My Live Requests ({savedInquiries.length})
                </h4>
                {savedInquiries.length > 0 && (
                  <span className="px-2 py-0.5 text-[8px] uppercase font-mono font-bold bg-forest text-sand rounded-xs">
                    ACTIVE
                  </span>
                )}
              </div>

              {savedInquiries.length === 0 ? (
                <p className="text-xs text-earth/50 italic py-2">
                  No active quotation inquiries created yet. Submit the form on the right to start tracking pricing estimates.
                </p>
              ) : (
                <div className="space-y-3 max-h-[250px] overflow-y-auto pr-1">
                  {savedInquiries.map((inq) => (
                    <div key={inq.id} className="bg-sand p-3 rounded-xl border border-forest/20 text-xs space-y-1.5 relative group">
                      <button 
                        onClick={() => handleClearInquiry(inq.id)}
                        className="absolute top-2 right-2 text-earth/40 hover:text-red-500 cursor-pointer hidden group-hover:block animate-fade-in"
                        title="Delete calculation request"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                      
                      <div className="flex justify-between items-center text-[10px] font-mono text-forest/75 font-bold">
                        <span>{inq.id}</span>
                        <span>{inq.dateStr}</span>
                      </div>
                      
                      <div>
                        <span className="font-bold text-forest block">{inq.sizeRequested}</span>
                        <span className="text-[10px] text-earth/70">Quantity: {inq.estimatedCount} pcs (approx. {inq.packageCount} packs)</span>
                      </div>

                      <div className="flex items-center gap-1.5 text-[9px] font-mono font-bold text-forest bg-forest/10 border border-forest/30 px-2 py-0.5 rounded-sm">
                        <FileCheck className="w-3.5 h-3.5 text-forest" />
                        <span>{inq.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Right panel: Wholesale Inquiry Form / Thank You Block */}
          <div className="lg:col-span-12 xl:col-span-8 bg-sand-medium border border-forest/30 rounded-2xl p-6 sm:p-8 relative">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="thankyou"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-12 space-y-4"
                >
                  <div className="w-16 h-16 bg-forest/10 border border-forest/25 text-forest mx-auto rounded-full flex items-center justify-center">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  
                  <div className="space-y-1">
                    <h3 className="font-serif text-2xl font-bold text-earth">Quote request filed successfully!</h3>
                    <p className="text-sm font-sans text-earth/80 max-w-md mx-auto">
                      Thank you for choosing an eco-friendly future. Our administrative logistics desk will reach out within 4 standard business hours.
                    </p>
                  </div>

                  <div className="bg-sand p-4 rounded-xl border border-forest/25 max-w-md mx-auto text-xs text-left text-earth space-y-2">
                    <span className="font-mono text-[9px] text-forest uppercase font-bold tracking-wider block">Estimated pack parameters:</span>
                    <ul className="space-y-1 list-disc list-inside text-earth/80 text-[11px]">
                      <li>Assigned logistic yard: Midnapore West Bengal Central Yard</li>
                      <li>Estimated cartons to ship: {Math.ceil(estimatedCount / 50)} heavy cargo boxes</li>
                      <li>Estimated chemical impact: <span className="text-forest font-bold font-mono">0.0% synthetic chemicals</span></li>
                    </ul>
                  </div>

                  <button
                    onClick={() => setSubmitted(false)}
                    className="bg-forest hover:bg-forest-light text-sand py-2.5 px-6 font-semibold rounded-lg text-xs tracking-wider uppercase font-mono transition-all duration-300 shadow-sm cursor-pointer"
                  >
                    Create another calculation
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="font-serif text-xl font-bold text-earth">Fulfill Trade Procurement Pricing</h3>
                    <p className="text-xs font-sans text-earth/70 mt-1">
                      Our commercial operations desk compiles precise transport quotes and bundle discounts based on target ports.
                    </p>
                  </div>

                  <form onSubmit={handleInquirySubmission} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-forest/75 uppercase tracking-wider mb-1.5">
                        Your Full Name:
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Priyan Bose"
                        className="w-full bg-sand border border-forest/30 rounded-lg px-3 py-2 text-sm text-earth placeholder-earth/40 focus:border-forest focus:outline-hidden"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-forest/75 uppercase tracking-wider mb-1.5">
                        Email Address:
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. priyan@hotelchain.com"
                        className="w-full bg-sand border border-forest/30 rounded-lg px-3 py-2 text-sm text-earth placeholder-earth/40 focus:border-forest focus:outline-hidden"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-forest/75 uppercase tracking-wider mb-1.5">
                        Phone (Optional):
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +91 98765 43210"
                        className="w-full bg-sand border border-forest/30 rounded-lg px-3 py-2 text-sm text-earth placeholder-earth/40 focus:border-forest focus:outline-hidden"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-forest/75 uppercase tracking-wider mb-1.5">
                        Target Plate Size:
                      </label>
                      <select
                        value={sizeRequested}
                        onChange={(e) => setSizeRequested(e.target.value)}
                        className="w-full bg-sand border border-forest/30 rounded-lg px-3 py-2 text-sm text-earth focus:border-forest focus:outline-hidden"
                      >
                        <option value="4&quot; Small Tasting Plate" className="bg-sand-medium">4" Small Tasting Plate</option>
                        <option value="6&quot; Dinner/Dessert Plate" className="bg-sand-medium">6" Dinner/Dessert Plate</option>
                        <option value="8&quot; Buffet / Appetizer Plate" className="bg-sand-medium">8" Buffet / Appetizer Plate</option>
                        <option value="10&quot; Big Dinner Plate" className="bg-sand-medium">10" Big Dinner Plate</option>
                        <option value="12&quot; Extra Large Feast Plate" className="bg-sand-medium">12" Extra Large Feast Plate</option>
                        <option value="Mixed Sizing Carton Suite" className="bg-sand-medium">Mixed Sizing Carton Suite</option>
                      </select>
                    </div>

                    {/* Quantity Estimation Slider */}
                    <div className="md:col-span-2">
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-[10px] font-mono font-bold text-forest/75 uppercase tracking-wider">
                          Target Pieces Count required:
                        </label>
                        <span className="text-xs font-mono font-bold text-forest bg-forest/10 border border-forest/20 px-2 py-0.5 rounded-sm">
                          {estimatedCount} Pieces
                        </span>
                      </div>
                      <input
                        type="range"
                        min="100"
                        max="5000"
                        step="100"
                        value={estimatedCount}
                        onChange={(e) => setEstimatedCount(Number(e.target.value))}
                        className="w-full h-1 bg-sand border-forest/25 rounded-lg appearance-none cursor-pointer accent-forest-light"
                      />
                      <div className="flex justify-between text-[9px] font-mono text-earth/50">
                        <span>100 Pieces (Minimal wholesale entry)</span>
                        <span>5000 Pieces max limit</span>
                      </div>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-[10px] font-mono font-bold text-forest/75 uppercase tracking-wider mb-1.5">
                        Shipping Delivery Location Address:
                      </label>
                      <input
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="e.g. Midnapore West, West Bengal, India, Pin-721101"
                        className="w-full bg-sand border border-forest/30 rounded-lg px-3 py-2 text-sm text-earth placeholder-earth/40 focus:border-forest focus:outline-hidden"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-[10px] font-mono font-bold text-forest/75 uppercase tracking-wider mb-1.5">
                        Specific customization requirements or additional requests:
                      </label>
                      <textarea
                        value={specialSpecification}
                        onChange={(e) => setSpecialSpecification(e.target.value)}
                        placeholder="e.g. Required mixed sizing package, double fluted cardboard carton box option, or customized branding stamp under plates..."
                        rows={3}
                        className="w-full bg-sand border border-forest/30 rounded-lg px-3 py-2 text-sm text-earth placeholder-earth/40 focus:border-forest focus:outline-hidden"
                      />
                    </div>

                    <div className="md:col-span-2 pt-2">
                      <button
                        type="submit"
                        className="w-full bg-forest hover:bg-forest-light text-sand font-bold py-3 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-md cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        Submit Quotation Inquiry
                      </button>
                    </div>

                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
