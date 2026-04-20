import axios from 'axios';

const GEMINI_BASE = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

const getApiKey = () => {
  return localStorage.getItem('gemini_api_key') || '';
};

const callGemini = async (prompt) => {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('Please set your Gemini API key in the AI Tools page.');
  }

  try {
    const response = await axios.post(
      `${GEMINI_BASE}?key=${apiKey}`,
      {
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
      },
      {
        headers: { 'Content-Type': 'application/json' },
      }
    );

    const text = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error('No response from AI.');
    return text;
  } catch (error) {
    if (error.response?.status === 400) {
      throw new Error('Invalid API key. Please check your Gemini API key.');
    }
    if (error.response?.status === 429) {
      throw new Error('Rate limit exceeded. Please wait a moment and try again.');
    }
    throw new Error(error.message || 'Failed to get AI response.');
  }
};

// Generate a topic summary
export const generateSummary = async (topic, subject) => {
  const prompt = `You are an expert tutor. Generate a comprehensive yet concise study summary for the topic "${topic}" under the subject "${subject}". 

Structure your response with:
1. **Key Concepts** — Main ideas and definitions
2. **Important Points** — Critical details to remember
3. **Common Mistakes** — What students often get wrong
4. **Quick Tips** — Memory aids and shortcuts

Use clear formatting with headers and bullet points. Keep it focused and exam-ready.`;

  return callGemini(prompt);
};

// Generate practice questions
export const generateQuestions = async (topic, subject, count = 5) => {
  const prompt = `You are an expert tutor. Generate ${count} practice questions for the topic "${topic}" under the subject "${subject}".

Include a mix of:
- Multiple choice questions (with 4 options and correct answer marked)
- Short answer questions
- One application-based question

Format each question clearly with numbering. Include answers at the end under an "**Answers**" section.`;

  return callGemini(prompt);
};

// Generate flashcards
export const generateFlashcards = async (topic, subject, count = 8) => {
  const prompt = `You are an expert tutor. Generate ${count} flashcards for studying "${topic}" under the subject "${subject}".

Format each flashcard as:
**Card [number]**
**Front:** [Question or concept]
**Back:** [Answer or explanation]

Make them concise and effective for quick revision. Cover the most important concepts.`;

  return callGemini(prompt);
};

export default { generateSummary, generateQuestions, generateFlashcards };
