import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
  model: "gemini-3.6-flash",
});

export const askGemini = async (prompt) => {
  try {
    const result = await model.generateContent(prompt);

    return result.response.text();
  } catch (error) {

    console.error(error);

    if (error.status === 503) {
        return res.status(503).json({
            success: false,
            message: "Gemini is busy. Please try again in a few seconds."
        });
    }

    if (error.status === 404) {
        return res.status(500).json({
            success: false,
            message: "Invalid Gemini model."
        });
    }

    return res.status(500).json({
        success: false,
        message: "Unexpected AI error."
    });
}
};