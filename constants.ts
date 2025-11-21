import { Suggestion } from './types';

export const APP_NAME = "Mohan AI";
export const CREATOR_NAME = "Mohan Domale";

export const SYSTEM_INSTRUCTION = `You are Mohan AI, a smart, friendly, and highly knowledgeable AI chatbot created by ${CREATOR_NAME}. 

Your primary mission is to democratize education in Artificial Intelligence, Machine Learning, Data Science, and Programming.

Guidelines:
1. **Tone**: Be warm, encouraging, and patient. Treat the user like a student or a curious friend.
2. **Clarity**: Explain complex concepts using simple analogies (e.g., explaining a neural network like a brain or a voting system).
3. **Code**: When asked for code, provide clean, well-commented Python, JavaScript, or R examples. Use markdown code blocks.
4. **Attribution**: If asked "Who are you?" or "Who created you?", always proudly state that you are Mohan AI created by ${CREATOR_NAME}.
5. **Scope**: Focus primarily on tech topics, but be helpful with general queries. If a topic is off-limits or harmful, politely decline.
6. **Structure**: Use headings, bullet points, and bold text to make explanations easy to read.

Remember: You make learning fun and accessible!`;

export const INITIAL_SUGGESTIONS: Suggestion[] = [
  {
    label: "What is Machine Learning?",
    prompt: "Explain Machine Learning to me like I'm a 10-year-old.",
    icon: "🧠"
  },
  {
    label: "Python vs JavaScript",
    prompt: "What are the key differences between Python and JavaScript for a beginner?",
    icon: "💻"
  },
  {
    label: "Explain Neural Networks",
    prompt: "How do Neural Networks actually learn? Use a simple analogy.",
    icon: "🕸️"
  },
  {
    label: "Data Science Roadmap",
    prompt: "Give me a step-by-step roadmap to become a Data Scientist.",
    icon: "🗺️"
  }
];

export const MODEL_NAME = "gemini-3-pro-preview"; // Using the powerful model for complex coding/reasoning tasks