import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Ship, 
  HelpCircle, 
  ChevronDown, 
  Headphones, 
  FileSpreadsheet, 
  FileCheck 
} from "lucide-react";
import InquiryForm from "./InquiryForm";

interface FaqItem {
  question: string;
  answer: string;
}

export default function ContactUsPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs: FaqItem[] = [
    {
      question: "What is your minimum order quantity (MOQ) for international ocean shipping?",
      answer: "Our entry-level MOQ for direct wholesale pricing is 100 plate specimens. For international shipping, we recommend palletized cargo orders of 1,000+ pieces to maximize transport efficiency and minimize per-specimen carbon footprints."
    },
    {
      question: "Are your raw areca leaves treated with chemical bleaching or sulfur?",
      answer: "No. Our charter guarantees zero chemical residues. We use exclusively ultra-high temperature stream purification (120°C) to sanitize the leaf structure and a biological pressure press to achieve mold structure. Our plates are entirely chemical-free, keeping food completely organic."
    },
    {
      question: "Can we emboss our company or event logo onto the plate rims?",
      answer: "Yes, for orders over 5,000 layers, we can engineer custom laser-cured stamp templates to emboss customized branding or event watermarks on the plate center, relying purely on tactile heat compression (no toxic inks)."
    },
    {
      question: "How long does it take for the plates to compost at home?",
      answer: "Under general backyard composting conditions, Leafsware plates return completely into natural soil organic matter within 45 to 60 days. They degrade faster if broken into smaller raw flakes and mixed with damp garden waste."
    }
  ];

  const warehouses = [
    {
      city: "Midnapore Dry Kilns",
      role: "Raw Harvest & Pressing",
      address: "Industrial Forestry Hub, Midnapore East, West Bengal, India",
      hours: "08:00 - 18:00 IST (Mon - Sat)",
      phone: "+91 (03222) 255401"
    },
    {
      city: "Kharagpur Port Desk",
      role: "Global Marine Logistics",
      address: "Logistics Block Sector 4, Kharagpur IT Park, West Bengal, India",
      hours: "09:00 - 17:00 IST (Mon - Fri)",
      phone: "+91 (03222) 299102"
    }
  ];

  return (
    <div id="contact-us-page-container" className="py-16 md:py-24 bg-sand border-b border-forest/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Editorial Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-forest uppercase block">
            — COMMERCE & INQUIRY —
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif text-earth font-bold tracking-tight">
            Connect with Our Dispatch Registry
          </h1>
          <div className="h-1 w-16 bg-forest mx-auto my-2" />
          <p className="text-sm text-earth/80">
            Whether ordering individual crates for private organic weddings, or coordinating bulk marine container logistics for hotel networks, our Bengal-based team serves your needs.
          </p>
        </div>

        {/* Global Pipeline Ribbon */}
        <div className="bg-forest text-sand p-6 rounded-2xl border border-forest-dark grid grid-cols-1 md:grid-cols-3 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-sand/25">
          <div className="flex flex-col items-center justify-center p-3 gap-2">
            <Ship className="w-6 h-6 text-kraft-light animate-bounce" />
            <div>
              <span className="block font-mono text-[10px] tracking-wider font-extrabold text-kraft-light">GLOBAL DESPATCH PIPELINE</span>
              <span className="text-xs text-sand/85 mt-0.5 block">Direct container routing from Kolkata Port</span>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center p-3 gap-2">
            <Clock className="w-6 h-6 text-kraft-light" />
            <div>
              <span className="block font-mono text-[10px] tracking-wider font-extrabold text-kraft-light">ADMINISTRATIVE SERVICE HOURS</span>
              <span className="text-xs text-sand/85 mt-0.5 block">Response guaranteed within 4 hours</span>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center p-3 gap-2">
            <Headphones className="w-6 h-6 text-kraft-light" />
            <div>
              <span className="block font-mono text-[10px] tracking-wider font-extrabold text-kraft-light">CLIENT SUPPORT DESK</span>
              <span className="text-xs text-sand/85 mt-0.5 block">Active trade advisors assigned per tier</span>
            </div>
          </div>
        </div>

        {/* Two Column Grid layout: Left contact details & FAQs, Right Inquiry Form wrapper */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Block: Offices & FAQ Accordion */}
          <div className="lg:col-span-5 space-y-10">
            
            {/* Office Coordinates Group */}
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-bold text-forest">Our Regional Coordinates</h3>
              <p className="text-xs text-earth/70 font-sans">
                Our facilities operate adjacent to our palm forest reserves in Southern Bengal to maintain immediate raw material access.
              </p>
              
              <div className="space-y-4 pt-2">
                {warehouses.map((wh, wIdx) => (
                  <div key={wIdx} className="bg-sand-medium border border-forest/20 p-5 rounded-xl text-left space-y-3">
                    <div className="flex items-center justify-between border-b border-forest/10 pb-2">
                      <h4 className="font-serif text-sm font-bold text-forest">{wh.city}</h4>
                      <span className="text-[9px] font-mono font-bold bg-forest/15 text-forest px-2 py-0.5 rounded">
                        {wh.role}
                      </span>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="flex items-start gap-2 text-earth/80">
                        <MapPin className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                        <span>{wh.address}</span>
                      </div>
                      <div className="flex items-center gap-2 text-earth/80">
                        <Clock className="w-4 h-4 text-forest shrink-0" />
                        <span>{wh.hours}</span>
                      </div>
                      <div className="flex items-center gap-2 text-earth/80">
                        <Phone className="w-4 h-4 text-forest shrink-0" />
                        <span>{wh.phone}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Help FAQ Accordion */}
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-bold text-forest">Wholesale Trade Guidance FAQ</h3>
              <p className="text-xs text-earth/70 font-sans">
                Quick facts to support your eco-certified catering decision metrics.
              </p>

              <div className="border border-forest/20 rounded-xl overflow-hidden divide-y divide-forest/10 bg-sand-medium">
                {faqs.map((faq, fIdx) => (
                  <div key={fIdx} className="text-left">
                    <button
                      onClick={() => setOpenFaq(openFaq === fIdx ? null : fIdx)}
                      className="w-full flex items-center justify-between p-4 cursor-pointer hover:bg-forest/5 transition-all text-sm font-serif font-bold text-forest"
                    >
                      <span className="pr-4 leading-normal">{faq.question}</span>
                      <ChevronDown 
                        className={`w-4 h-4 text-forest transition-transform duration-300 shrink-0 ${
                          openFaq === fIdx ? "rotate-180" : ""
                        }`} 
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {openFaq === fIdx && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden bg-sand/35"
                        >
                          <p className="p-4 pt-1 text-xs text-earth/80 leading-relaxed font-sans">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Block: Inquiry form section context */}
          <div className="lg:col-span-7">
            
            {/* Embedding standard client inquiry tracking form */}
            <InquiryForm />

          </div>

        </div>

      </div>
    </div>
  );
}
