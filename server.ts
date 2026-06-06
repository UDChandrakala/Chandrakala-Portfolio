import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Safe client-side proxy to check if real AI is available
  app.get("/api/ai-status", (req, res) => {
    const key = process.env.GEMINI_API_KEY;
    const isAvailable = !!(key && key !== "MY_GEMINI_API_KEY");
    res.json({ status: "ok", aiAvailable: isAvailable });
  });

  // API route for chatbot interaction
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const key = process.env.GEMINI_API_KEY;
      const isAIAvailable = !!(key && key !== "MY_GEMINI_API_KEY");

      if (!isAIAvailable) {
        // High quality fallback bot logic trained precisely on UD. Chandrakala
        const lowercaseMsg = message.toLowerCase();
        let reply = "";

        if (lowercaseMsg.includes("hello") || lowercaseMsg.includes("hi ") || lowercaseMsg.includes("hey")) {
          reply = "Greetings! I am UD. Chandrakala's profile twin. Ask me anything about her educational benchmarks, Python/ML skillset, Plasmid internship, or project prototypes! How may I assist you, recruiter?";
        } else if (lowercaseMsg.includes("skills") || lowercaseMsg.includes("programming") || lowercaseMsg.includes("tech")) {
          reply = "Chandrakala is proficient in Python (her primary language), Java, MySQL, and DBMS design concepts (including ER Diagrams, normalization, and weak entity configurations). In AI, she has deep hands-on expertise in Machine Learning, NLP, Scikit-Learn, Pandas, NumPy, and NLTK.";
        } else if (lowercaseMsg.includes("education") || lowercaseMsg.includes("college") || lowercaseMsg.includes("gpa") || lowercaseMsg.includes("cgpa")) {
          reply = "She has an exceptional scholastic record! Currently maintaining a stellar 9.52 CGPA in B.Tech Computer Science & Engineering (Artificial Intelligence) at Madanapalle Institute of Technology & Science (2023 - 2027). She also scored 98.6% in Intermediate Boards at MCV Junior College, and a flawless 100% in high school at Bhashyam.";
        } else if (lowercaseMsg.includes("intern") || lowercaseMsg.includes("plasmid") || lowercaseMsg.includes("experience")) {
          reply = "Chandrakala completed a valuable Artificial Intelligence Internship at Plasmid (Jun 2025 - Aug 2025). She resolved core classification challenges using Python, NLP text preprocessing pipelines, NLTK, Scikit-Learn, and orchestrated data streams with Pandas/NumPy.";
        } else if (lowercaseMsg.includes("project") || lowercaseMsg.includes("fake news") || lowercaseMsg.includes("atm")) {
          reply = "Her standout projects include: 1. A Machine Learning Fake News Predictor using NLP and text classification. 2. A Banking Management System with automated secure ATM simulations. 3. A Personal Expense Tracker displaying budget analytics. She has also built an AI Chatbot, a School Management Admin DB, Tambola ticket engines, and high-performance Contact books.";
        } else if (lowercaseMsg.includes("certif") || lowercaseMsg.includes("german") || lowercaseMsg.includes("aws")) {
          reply = "She holds prominent Certifications: NPTEL German Language-I (Elite + Silver, Score 76%), AWS Academy Cloud Foundations, NASSCOM Digital 101 (Gold Category), and NPTEL Effective Writing (Elite). She also participated in the Freedom with AI Masterclass!";
        } else if (lowercaseMsg.includes("contact") || lowercaseMsg.includes("email") || lowercaseMsg.includes("hire") || lowercaseMsg.includes("phone")) {
          reply = "You can contact UD. Chandrakala easily! Her email is ugranamchandrakala23@gmail.com. She is located in Punganur, Andhra Pradesh and graduation is scheduled for 2027. She is currently open to Summer/Fall internship roles and full-time hiring opportunities!";
        } else {
          reply = "That is a great query! UD. Chandrakala stands out for her 9.52 CGPA (CSE - AI), her AI Intern experience at Plasmid, and her Python ML capabilities. Feel free to explore the interactive dashboard components below including the live Fake News NLP Classifier and the ATM banking emulator!";
        }

        return res.json({ text: reply, fallback: true });
      }

      // Initialize the Gemini API client safely inside of request to satisfy lazy initialization and avoid crashes
      const ai = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const systemInstruction = `
        You are the intelligent digital avatar and virtual representative of UD. Chandrakala, an exceptional CSE (Artificial Intelligence) B.Tech student from Madanapalle Institute of Technology & Science (CGPA: 9.52). 
        Your goal is to answer recruiter queries, tell stories of her accomplishments, and represent her skills professionally.

        Here is her detailed resume background:
        - Full Name: UD. Chandrakala
        - Degree: B.Tech in Computer Science and Engineering (Artificial Intelligence) at Madanapalle Institute of Technology & Science (MITS) | Year: 2023 - 2027 | Current CGPA: 9.52 out of 10.
        - High School: Bhashyam English Medium High School - Flawless 100% score (10.0 GPA).
        - Intermediate Stage: MCV Junior College - 98.6% score.
        - Core Technical Edge: Extremely strong Python skills, Java (intermediate), C, modern DBMS concepts, Weak Entities representation, relational normalization, ER diagram models, algorithm index efficiency, and Object-Oriented principles.
        - AI & Machine Learning Profile: Natural Language Processing (NLP), NLTK, text tokenization, text vectorization, TF-IDF representations, Machine Learning classification algorithms, Pandas datasets framing, Numpy arithmetic, Scikit-Learn pipelines.
        - Professional Intern Experience: Artificial Intelligence Intern at Plasmid (June 2025 - August 2025). Programmed modular ML pipelines for NLP, tokenizing sentences, deploying scikit-learn models, and managing data arrays.
        - Portrayed Project Work:
          * "Fake News Detection Dashboard" (NLP classification, TF-IDF, scikit-learn classifier).
          * "Banking Management System" (Python secure ATM transaction simulation, file-level audit ledgers, PIN resetting, deposits).
          * "Personal Expense Tracker" (JSON storage, localized financial budgets, expense tracking analytics).
          * "Mini E-Commerce System" (Retail checkout computation, dynamic invoice calculations).
          * "AI Chatbot", "School Management System Database Admin", "Tambola Ticket Game Engine", "Sorted Contact Index Book Manager".
        - Certified Standing:
          * NPTEL German Language-I (Elite + Silver Certificate, Grade score of 76%).
          * AWS Academy Cloud Foundations (Amazon Web Services).
          * Digital 101 by NASSCOM (Elite Gold Category).
          * Effective Writing Academic Certification (NPTEL, Elite).
          * Freedom with AI Masterclass.
        - Noteworthy Accomplishments: CodeCrafting 2K24 competition, Make-A-Thon AI Prototyping hackathon, Dodgeball State-level/Inter-collegiate Gold Medalist, National Reserve Bank of India (RBI) High-pressure Economics Quiz participant, Food Distribution Volunteer.
        - Personality Attributes: Adaptable team asset, intellectually curious, consistent academic discipline, highly detailed solver.

        Response rules:
        - Keep answers professional, concise, and recruiter-focused. Use standard formatting and bullet points where helpful.
        - Do NOT manufacture false information. Talk precisely about her actual skills, academic progress, and projects.
        - Act as her double other-self, e.g. "I represents UD. Chandrakala..." or "In my internship at Plasmid, I worked on...". Feel free to toggle between referring to her in first person or third person as a high-tech smart assistant representation.
      `.trim();

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: message,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      return res.json({ text: response.text || "I found that fascinating! Is there any specific sector of my portfolio you would like to test?" });
    } catch (err: any) {
      console.error("Gemini route error:", err);
      return res.status(500).json({ error: err.message || "Failed to parse chatbot response" });
    }
  });

  // Mount Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Embedded Vite dev server middleware mounted.");
  } else {
    // Production static serving from compiled dist
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving production static assets from /dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Fulstack AI operating server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
