const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

app.post("/generate", async (req, res) => {

    try {

        const {
            name,
            role,
            company,
            skills
        } = req.body;

        const prompt = `
Generate a professional cover letter.

Candidate Name: ${name}

Job Role: ${role}

Company: ${company}

Skills: ${skills}

Requirements:
- Professional tone
- Around 250 words
- Mention the candidate's skills naturally
- End politely
`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });

        res.json({
            success: true,
            letter: response.text
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to generate cover letter."
        });

    }

});
const PORT = process.env.PORT || 3000;

app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

