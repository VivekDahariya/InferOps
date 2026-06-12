const nlp = require("compromise");
const natural = require("natural");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

const app = express();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "InferOps Backend Running",
  });
});

app.post("/classify", async (req, res) => {
  try {
    const {
      companyName,
      description,
      examples,
      userMessage,
      classifier,
    } = req.body;

    console.log("\n====================");
    console.log("Incoming Request:", userMessage);
    console.log("Mode:", classifier);

    // ==========================================
    // INFEROPS ENGINE
    // ==========================================

    if (classifier === "inferops") {
      const corpus = [
        description,
        ...examples,
      ].join(" ");

      // ---------------------
      // TF-IDF SCORE
      // ---------------------

      const tfidf = new natural.TfIdf();

      tfidf.addDocument(corpus);

      let tfidfScore = 0;

      tfidf.tfidfs(
        userMessage,
        (i, measure) => {
          tfidfScore = measure;
        }
      );

      // ---------------------
      // KEYWORD SCORE
      // ---------------------

      const corpusTerms = nlp(corpus)
        .terms()
        .out("array")
        .map((w) => w.toLowerCase());

      const queryTerms = nlp(userMessage)
        .terms()
        .out("array")
        .map((w) => w.toLowerCase());

      const uniqueCorpus = new Set(
        corpusTerms
      );

      let matches = 0;

      queryTerms.forEach((term) => {
        if (uniqueCorpus.has(term)) {
          matches++;
        }
      });

      const keywordScore =
        queryTerms.length > 0
          ? matches / queryTerms.length
          : 0;

      // ---------------------
      // FINAL SCORE
      // ---------------------

      const normalizedTfidf =
        Math.min(tfidfScore / 2, 1);

      const finalScore =
        normalizedTfidf * 0.7 +
        keywordScore * 0.3;

      console.log(
        "TFIDF:",
        normalizedTfidf
      );

      console.log(
        "Keyword:",
        keywordScore
      );

      console.log(
        "Final:",
        finalScore
      );

      if (finalScore < 0.25) {
        return res.json({
          relevant: false,
          engine: "inferops",
          response: `We are here to help regarding ${companyName} services and support. How may we assist you today?`,
        });
      }

      const answerPrompt = `
Company Name:
${companyName}

Company Description:
${description}

Relevant Examples:
${examples.join("\n")}

User Question:
${userMessage}

Answer as a helpful company assistant.
`;

      try {
        const answerResult =
          await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: answerPrompt,
          });

        return res.json({
          relevant: true,
          engine: "inferops",
          response: answerResult.text,
        });
      } catch (err) {
        console.error(
          "InferOps Answer Error:",
          err.message
        );

        return res.json({
          relevant: true,
          engine: "inferops",
          response:
            "Our AI assistant is currently busy. Please try again in a moment.",
        });
      }
    }

    // ==========================================
    // AI CLASSIFIER
    // ==========================================

    const classificationPrompt = `
You are a relevance classifier.

Company Name:
${companyName}

Company Description:
${description}

Relevant Examples:
${examples.join("\n")}

User Query:
${userMessage}

Reply with ONLY ONE WORD:

RELEVANT

or

IRRELEVANT
`;

    const classificationResult =
      await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: classificationPrompt,
      });

    const decision =
      classificationResult.text
        .trim()
        .toUpperCase();

    console.log(
      "AI Classifier Decision:",
      decision
    );

    if (decision.includes("IRRELEVANT")) {
      return res.json({
        relevant: false,
        engine: "ai",
        response: `We are here to help regarding ${companyName} services and support. How may we assist you today?`,
      });
    }

    const answerPrompt = `
Company Name:
${companyName}

Company Description:
${description}

Relevant Examples:
${examples.join("\n")}

User Question:
${userMessage}

Answer as a helpful company assistant.
`;

    try {
      const answerResult =
        await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: answerPrompt,
        });

      return res.json({
        relevant: true,
        engine: "ai",
        response: answerResult.text,
      });
    } catch (err) {
      console.error(
        "AI Answer Error:",
        err.message
      );

      return res.json({
        relevant: true,
        engine: "ai",
        response:
          "Our AI assistant is currently busy. Please try again in a moment.",
      });
    }
  } catch (error) {
    console.error(
      "Server Error:",
      error
    );

    return res.status(500).json({
      error: "Something went wrong",
    });
  }
});

const PORT = 8000;

app.listen(PORT, () => {
  console.log(
    `Server running on ${PORT}`
  );
});