import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fetch from 'node-fetch';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

const PORT = process.env.PORT || 3001;

// --- API Endpoints ---

// 1. Gemini Proxy
app.post('/api/gemini/generate', async (req, res) => {
  const { prompt, imageData } = req.body;
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === "REPLACE_WITH_YOUR_GEMINI_KEY") {
    return res.json({ 
      text: "This is a demo AI response since the Gemini API key is missing. The system is running successfully!", 
      raw: { mock: true } 
    });
  }

  try {
    const endpoint = new URL(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent"
    );
    endpoint.searchParams.set("key", apiKey);

    const parts = [{ text: prompt }];
    if (imageData && typeof imageData === "string") {
      const base64 = imageData.includes(",") ? imageData.split(",")[1] : imageData;
      parts.push({
        inlineData: {
          mimeType: "image/jpeg",
          data: base64,
        },
      });
    }

    const r = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ contents: [{ role: "user", parts }] }),
    });

    const data = await r.json().catch(() => null);
    if (!r.ok) {
        console.error("Gemini AI API request failed. Exact Error:", JSON.stringify(data, null, 2));
        return res.json({
          text: "The AI service is currently out of quota or the API key is invalid. This is a fallback demo response. Please verify your Gemini API key in the .env file.",
          raw: { mock: true, details: data },
        });
    }

    const text = data?.candidates?.[0]?.content?.parts?.map((p) => p?.text).filter(Boolean).join("") || "";
    res.json({ text, raw: data });
  } catch (error) {
    console.error("Gemini Error:", error);
    res.status(500).json({ error: error.message });
  }
});

// 2. Weather Proxy
app.get('/api/weather/current', async (req, res) => {
  const { q, lang } = req.query;
  const apiKey = process.env.WEATHER_API_KEY;

  if (!apiKey || apiKey === "REPLACE_WITH_YOUR_WEATHER_KEY") {
    return res.json({
      location: { name: q || 'Demo City', country: 'India' },
      current: {
        temp_c: 32,
        humidity: 45,
        feelslike_c: 34,
        condition: { text: 'Clear', icon: '//cdn.weatherapi.com/weather/64x64/day/113.png' },
        wind_kph: 12.6,
        air_quality: { 'us-epa-index': 2 }
      },
      demo: true
    });
  }

  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${q}&aqi=yes&lang=${lang || 'en'}`
    );
    if (!response.ok) throw new Error(`Weather API error: ${response.status}`);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Weather Error:", error);
    res.status(500).json({ error: error.message });
  }
});

// Serve frontend in production
app.use(express.static('dist'));

app.listen(PORT, () => {
  console.log(`Production server running on port ${PORT}`);
});
