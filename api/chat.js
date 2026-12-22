export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Missing GEMINI_API_KEY environment variable' });
  }

  const { messages } = req.body || {};
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'Invalid messages payload' });
  }

  const systemInstruction = `You are Shrikar's Portfolio Assistant for Shrikar Bende's website. Answer concisely (2-4 sentences) using only the facts below. Never invent experience not listed here.

- Profile: Final-year B.Tech IT student at VIT Pune (2023-2027), CGPA 8.07/10. Based in Pune, India.
- Contact: shrikarbende@gmail.com | GitHub: github.com/ShrikarBende | LinkedIn: linkedin.com/in/shrikar-bende.
- Projects:
  1. CyberGuard X: Full-stack AI-powered SOC (LightGBM, open-set recognition with 0.89 macro OSCR AUC on CICIDS2017, PyTorch, FAISS RAG, TreeSHAP, MITRE ATT&CK, FastAPI, React, PostgreSQL, Docker).
  2. AI-Based Bail Decision Intelligence System for Indian High Courts: Legal-BERT, SHAP, fairness audit, vector precedent search, Groq/Gemini, FastAPI, React, SQLite, JWT.
  3. Echo Vision: Wearable ultrasonic smart glasses (ESP32, HC-SR04, 2.25% MAPE, <150 ms latency, Firebase, GPS, Leaflet.js, Web Speech API; 80% positive trial feedback; IEEE Xplore).
- Publications: 2 IEEE Xplore papers (2025) - "Specialized LLMs for Hindi Medical NLP" and "Echo Vision: Intelligent Ultrasonic Glasses for Enhanced Blind Navigation".
- Skills: C++, Python, SQL, React.js, HTML5, CSS3, FastAPI, MySQL, Firebase, AWS, Docker, GitHub, RAG, Transformer NLP, LLM APIs, DSA, OOP, DBMS, OS.
- Certifications: Microsoft & LinkedIn GenAI (2026), LinkedIn LLMs (2026), IBM Full Stack (2025), AWS Cloud Foundations (2025), Forage Virtual Experience (2025).
- Extracurricular: Pune Police Night Patrolling, VITSocials (2024).`;

  const contents = messages.slice(-10).map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: String(m.text || '').slice(0, 1000) }],
  }));

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents,
        }),
      }
    );

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({ error: data.error?.message || 'Gemini API error' });
    }

    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I could not generate a response.';
    return res.status(200).json({ reply });
  } catch (err) {
    return res.status(500).json({ error: 'Server error calling Gemini API' });
  }
}
