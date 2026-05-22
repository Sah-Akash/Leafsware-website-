import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

async function startServer() {
  const app = express();
  app.use(express.json());

  const PORT = 3000;

  // Setup lazy load or safe handling of Gemini API Key
  let ai: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI {
    if (!ai) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        console.warn("WARNING: GEMINI_API_KEY environment variable is not set. Real-time Gemini will drop back to high fidelity sandbox simulation.");
      }
      ai = new GoogleGenAI({
        apiKey: apiKey || "dummy-key",
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
    return ai;
  }

  // API Health Check
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      hasApiKey: !!process.env.GEMINI_API_KEY,
      timestamp: new Date().toISOString()
    });
  });

  // Eco Advisor API route
  app.post("/api/eco-advisor", async (req, res) => {
    const { eventType, guestCount, durationHours, mealType, additionalNotes } = req.body;
    
    if (!eventType || !guestCount || !mealType) {
      return res.status(400).json({ error: "Missing required fields: eventType, guestCount, and mealType are required." });
    }

    const numericGuests = Math.max(1, Number(guestCount));
    const hours = Math.max(1, Number(durationHours || 4));

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // High fidelity sandboxed simulation if no API Key provided
      let platesMultiplier = 1.3;
      if (mealType === 'heavy-buffet') platesMultiplier = 2.4;
      else if (mealType === 'full-course') platesMultiplier = 2.8;
      else if (mealType === 'moderate') platesMultiplier = 1.8;

      const total = Math.ceil(numericGuests * platesMultiplier);
      const isBuffet = mealType === 'heavy-buffet' || mealType === 'full-course';

      const sizes = [
        { size: isBuffet ? "12\" Extra Large Plate" : "10\" Big Plate", inch: isBuffet ? 12 : 10, count: Math.ceil(numericGuests * 1.0), purpose: "Main regional dishes & entree servings." },
        { size: "8\" Buffet Plate", inch: 8, count: Math.ceil(numericGuests * 0.8), purpose: "Starter pastries, high-tea snacks, or side salads." },
        { size: "6\" Dinner/Dessert Plate", inch: 6, count: Math.ceil(numericGuests * 0.7), purpose: "Sweet desserts & local confectionery." }
      ];

      const cleanSizes = sizes.filter(s => s.count > 0);

      const computedTotal = cleanSizes.reduce((acc, curr) => acc + curr.count, 0);

      // 100, 50, 25 box combinations
      let remaining = computedTotal;
      const recs = [];
      
      if (remaining >= 100) {
        const hunds = Math.floor(remaining / 100);
        recs.push({ packageName: "100 Pieces Box", boxCount: hunds, estimatedCostFeedback: "Direct wholesale packing. Maximizes your shipping value." });
        remaining = remaining % 100;
      }
      if (remaining >= 50) {
        const fifties = Math.floor(remaining / 50);
        recs.push({ packageName: "50 Pieces Box", boxCount: fifties, estimatedCostFeedback: "Perfect stack for distribution points." });
        remaining = remaining % 50;
      }
      if (remaining > 0) {
        const twentyfives = Math.ceil(remaining / 25);
        recs.push({ packageName: "25 Pieces Box", boxCount: twentyfives, estimatedCostFeedback: "Hygienic small bundles ideal for dessert counters." });
      }

      return res.json({
        totalPlatesNeeded: computedTotal,
        sizeBreakdown: cleanSizes,
        packageRecommendation: recs,
        environmentalImpact: {
          co2SavedKg: Math.round(computedTotal * 0.14 * 10) / 10,
          plasticAvoidedGrams: computedTotal * 40,
          waterSavedLiters: Math.round(computedTotal * 1.5 * 10) / 10,
          narrative: `Splendid! Opting for Leafsware Sal and Areca leaf plates prevents approximately ${(computedTotal * 40 / 1000).toFixed(1)} kilograms of hazardous single-use plastics from polluting landfills. You are preserving water resources and directly empowering native rural artisans who carefully handcraft each plate.`
        },
        sustainabilityGuide: [
          "Set up clearly labeled 'Leafsware Organic Only' disposal bins in high-traffic catering zones.",
          "Coordinate with your venue to ensure plates are sent directly to a local commercial composting heap or farm composting pit.",
          "Skip any toxic plastic wrapping on tables—use raw jute fabric runners, forest vines, or reusable cotton linens to match the Leafsware visual theme."
        ],
        proTips: [
          "Leafsware is fully microwave and oven safe (up to 45 seconds on high), meaning leftovers are super easy to reheat natively.",
          "Our patented structural hot-press design prevents any moisture leak, withstanding hot curries, rich gravies, and soups for hours of dining enjoyment."
        ]
      });
    }

    try {
      const client = getGeminiClient();
      const systemPrompt = `You are the chief environmental sustainability advisor for Leafsware, a premium brand of 100% natural, biodegradable areca & sal leaf plates. 
Your responsibility is to recommend custom plate size distributions, optimal box counts, and produce accurate circular economy impact statistics for user events.

Leafsware Plate Catalog Sizes:
- 4" Small Plate: Dipping sauces, starters, pickles, tiny appetizers.
- 6" Dinner/Dessert Plate: Sweets, pastries, local desserts, cookies, wedding cake, or temple prashad.
- 8" Buffet Plate: High tea snacks, light breakfast, starters, side dishes.
- 10" Big Plate: Formal lunches, light dinners, single entrees.
- 12" Extra Large Plate: Heavy-buffet multi-cuisine dinners, grand marriage feasts, heavy catering.

Packaging options are sold in: 25 pieces, 50 pieces, or 100 pieces packages.

Based on the event specifics (EventType, GuestCount, mealType, notes), calculate:
1. Total plates needed split across applicable sizing. Be realistic – guests usually consume more than 1 plate.
2. Best combination of 25, 50, or 100 packs to cover the total with minimal leftovers.
3. Realistic environmental impact stats:
   - Plastic Avoided: 40 grams of plastic per plate compared to traditional plastic or Styrofoam plates.
   - CO₂ saved: 0.14 kg CO₂ equivalent saved per plate.
   - Water saved: 1.5 Liters of industrial washing/cleaning water saved compared to washing reusable ceramic/glass dinnerware.
4. An engaging brand narrative highlighting the rural empowerment aspect (Leaves are naturally shed and collected by forest tribes in West Bengal, India, requiring zero deforestation).
5. A list of 3 actionable eco-composting setup guides for the event.
6. A few pro tips about leaf plates performance.

Output strictly valid JSON obeying the defined schema. Use actual numeric values.`;

      const requestPrompt = `Provide a leaf plate advice and calculation response (in strict JSON) for:
Event Type: ${eventType}
Guest Count: ${numericGuests}
Duration (Hrs): ${hours}
Dining Meal Style: ${mealType}
Additional Event Notes: ${additionalNotes || "None"}`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: requestPrompt,
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              totalPlatesNeeded: { type: Type.INTEGER },
              sizeBreakdown: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    size: { type: Type.STRING },
                    inch: { type: Type.NUMBER },
                    count: { type: Type.INTEGER },
                    purpose: { type: Type.STRING }
                  },
                  required: ["size", "inch", "count", "purpose"]
                }
              },
              packageRecommendation: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    packageName: { type: Type.STRING },
                    boxCount: { type: Type.INTEGER },
                    estimatedCostFeedback: { type: Type.STRING }
                  },
                  required: ["packageName", "boxCount", "estimatedCostFeedback"]
                }
              },
              environmentalImpact: {
                type: Type.OBJECT,
                properties: {
                  co2SavedKg: { type: Type.NUMBER },
                  plasticAvoidedGrams: { type: Type.NUMBER },
                  waterSavedLiters: { type: Type.NUMBER },
                  narrative: { type: Type.STRING }
                },
                required: ["co2SavedKg", "plasticAvoidedGrams", "waterSavedLiters", "narrative"]
              },
              sustainabilityGuide: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              proTips: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: [
              "totalPlatesNeeded",
              "sizeBreakdown",
              "packageRecommendation",
              "environmentalImpact",
              "sustainabilityGuide",
              "proTips"
            ]
          }
        }
      });

      if (response && response.text) {
        const data = JSON.parse(response.text.trim());
        res.json(data);
      } else {
        throw new Error("Empty response from Gemini GenAI");
      }
    } catch (err) {
      console.error("Gemini GenAI Error:", err);
      res.status(500).json({ error: "Intelligent calculation failed, using fallback.", details: String(err) });
    }
  });

  // Vite development integration
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Vite development middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving build outputs under static distribution...");
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Leafsware Full-Stack Container running flawlessly on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Error launching Leafsware container:", error);
});
