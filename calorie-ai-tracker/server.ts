import { fileURLToPath } from 'node:url'
import path from 'path'
import express, { Request, Response } from 'express'
import { GoogleGenAI, Type } from '@google/genai'
import { createServer as createViteServer } from 'vite'
import dotenv from "dotenv"

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

import { PRESET_DEMO_MEALS, COMMON_FOOD_DATABASE } from "./src/data/foodDatabase.js"

async function startServer() {
  const app = express();
  const PORT = 3000;
  const EXPO_WEB_DIR = path.resolve(__dirname, "..", "template-mobile", "web-build");

  app.use(express.json({ limit: "15mb" }));

  app.get("/api/health", (req: Request, res: Response) => {
    res.json({ status: "ok", time: new Date() });
  });

  app.get("/api/foods-db", (req: Request, res: Response) => {
    res.json(COMMON_FOOD_DATABASE);
  });

  app.post("/api/analyze-food", async (req: Request, res: Response): Promise<void> => {
    try {
      const { imageBase64, mimeType, presetId } = req.body;

      if (presetId) {
        const foundPreset = PRESET_DEMO_MEALS.find((p) => p.id === presetId);
        if (foundPreset) {
          const mappedItems = foundPreset.items.map((item) => ({
            name: item.name,
            portion: item.portion,
            calories: item.calories,
            proteinG: item.proteinG,
            carbsG: item.carbsG,
            fatG: item.fatG,
            fiberG: Math.round((item.proteinG + item.carbsG + item.fatG) * 0.15),
            sugarG: Math.round(item.carbsG * 0.2),
            sodiumMg: 180,
            cholesterolMg: 15,
            confidence: 0.98,
          }));

          res.json({
            success: true,
            isDemoMode: false,
            mealName: foundPreset.name,
            items: mappedItems,
            totalCalories: foundPreset.calories,
            totalProtein: foundPreset.proteinG,
            totalCarbs: foundPreset.carbsG,
            totalFat: foundPreset.fatG,
            totalFiber: Math.round((foundPreset.proteinG + foundPreset.carbsG + foundPreset.fatG) * 0.15),
            totalSugar: Math.round(foundPreset.carbsG * 0.2),
            totalSodium: 180,
            totalCholesterol: 15,
            nutritionalRating: "A",
            tips: "Excellent balanced meal containing high-quality proteins and healthy fiber. Great for muscle repair and continuous energy release.",
          });
          return;
        }
      }

      if (!imageBase64) {
        res.status(400).json({ error: "Missing imageBase64 data in request body." });
        return;
      }

      const activeMimeType = mimeType || "image/jpeg";
      const key = process.env.GEMINI_API_KEY;

      if (!key || key === "MY_GEMINI_API_KEY" || key === "") {
        console.warn("GEMINI_API_KEY is not configured. Falling back to simulated analysis.");

        const simulatedItems = [
          { name: "Sautéed chicken tenderloins", portion: "120g", calories: 195, proteinG: 26, carbsG: 0, fatG: 4.2, fiberG: 0, sugarG: 0, sodiumMg: 420, cholesterolMg: 75, confidence: 0.88 },
          { name: "Avocado wedges", portion: "1/2 piece", calories: 120, proteinG: 1.5, carbsG: 6, fatG: 11, fiberG: 5, sugarG: 0, sodiumMg: 7, cholesterolMg: 0, confidence: 0.92 },
          { name: "Brown rice with sesame seeds", portion: "1/2 cup cooked", calories: 108, proteinG: 2.5, carbsG: 22, fatG: 1.0, fiberG: 1.8, sugarG: 0.2, sodiumMg: 2, cholesterolMg: 0, confidence: 0.85 },
          { name: "Mixed garden salad greens", portion: "1 bowl", calories: 15, proteinG: 0.8, carbsG: 2.8, fatG: 0.1, fiberG: 1.2, sugarG: 1.5, sodiumMg: 6, cholesterolMg: 0, confidence: 0.94 },
        ];

        const totalCalories = simulatedItems.reduce((acc, item) => acc + item.calories, 0);
        const totalProtein = Number(simulatedItems.reduce((acc, item) => acc + item.proteinG, 0).toFixed(1));
        const totalCarbs = Number(simulatedItems.reduce((acc, item) => acc + item.carbsG, 0).toFixed(1));
        const totalFat = Number(simulatedItems.reduce((acc, item) => acc + item.fatG, 0).toFixed(1));
        const totalFiber = Number(simulatedItems.reduce((acc, item) => acc + item.fiberG, 0).toFixed(1));
        const totalSugar = Number(simulatedItems.reduce((acc, item) => acc + item.sugarG, 0).toFixed(1));
        const totalSodium = simulatedItems.reduce((acc, item) => acc + item.sodiumMg, 0);
        const totalCholesterol = simulatedItems.reduce((acc, item) => acc + item.cholesterolMg, 0);

        res.json({
          success: true,
          isDemoMode: true,
          mealName: "Delicious Macro Power Bowl",
          items: simulatedItems,
          totalCalories,
          totalProtein,
          totalCarbs,
          totalFat,
          totalFiber,
          totalSugar,
          totalSodium,
          totalCholesterol,
          nutritionalRating: "A-",
          tips: "Running simulated analysis. Configure GEMINI_API_KEY for live AI analysis. This meal is rich in protein, fiber, and healthy fats.",
        });
        return;
      }

      console.log("Configuring GoogleGenAI with live API key...");
      const ai = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const imagePart = {
        inlineData: {
          mimeType: activeMimeType,
          data: imageBase64,
        },
      };

      const promptPart = {
        text: "Analyze this meal image and provide calories, protein, carbs, fat, fiber, sugar, sodium, and cholesterol for each item plus totals. Return JSON only.",
      };

      const finalSchema = {
        type: Type.OBJECT,
        properties: {
          mealName: { type: Type.STRING },
          items: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                portion: { type: Type.STRING },
                calories: { type: Type.INTEGER },
                proteinG: { type: Type.NUMBER },
                carbsG: { type: Type.NUMBER },
                fatG: { type: Type.NUMBER },
                fiberG: { type: Type.NUMBER },
                sugarG: { type: Type.NUMBER },
                sodiumMg: { type: Type.INTEGER },
                cholesterolMg: { type: Type.INTEGER },
                confidence: { type: Type.NUMBER },
              },
              required: ["name", "portion", "calories", "proteinG", "carbsG", "fatG", "fiberG", "sugarG", "sodiumMg", "cholesterolMg", "confidence"],
            },
          },
          totalCalories: { type: Type.INTEGER },
          totalProtein: { type: Type.NUMBER },
          totalCarbs: { type: Type.NUMBER },
          totalFat: { type: Type.NUMBER },
          totalFiber: { type: Type.NUMBER },
          totalSugar: { type: Type.NUMBER },
          totalSodium: { type: Type.INTEGER },
          totalCholesterol: { type: Type.INTEGER },
          nutritionalRating: { type: Type.STRING },
          tips: { type: Type.STRING },
        },
        required: ["mealName", "items", "totalCalories", "totalProtein", "totalCarbs", "totalFat", "totalFiber", "totalSugar", "totalSodium", "totalCholesterol", "nutritionalRating", "tips"],
      };

      console.log("Calling Gemini vision model...");
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: { parts: [imagePart, promptPart] },
        config: {
          responseMimeType: "application/json",
          responseSchema: finalSchema,
          temperature: 0.2,
        },
      });

      const responseText = response.text;
      if (!responseText) throw new Error("Empty response from Gemini.");

      const parsedData = JSON.parse(responseText.trim());
      res.json({
        success: true,
        isDemoMode: false,
        ...parsedData,
      });
    } catch (error: any) {
      console.error("Analysis error:", error);
      res.status(500).json({
        success: false,
        error: error.message || "Analysis failed.",
      });
    }
  });

  // Serve Expo web build if present; otherwise fall back to Vite middleware
  const fs = await import("fs");
  if (fs.existsSync(EXPO_WEB_DIR)) {
    app.use(express.static(EXPO_WEB_DIR));
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(EXPO_WEB_DIR, "index.html"));
    });
    console.log(`Serving Expo web build from ${EXPO_WEB_DIR}`);
  } else if (process.env.NODE_ENV !== "production") {
    console.log("Running in DEVELOPMENT mode with dynamic Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Running in PRODUCTION mode with compiled asset serving...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`API available at http://localhost:${PORT}/api/analyze-food`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
