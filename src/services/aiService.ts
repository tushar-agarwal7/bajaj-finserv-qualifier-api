import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GEMINI_API_KEY || '';
const genAI = new GoogleGenerativeAI(apiKey);

export const getAIResponse = async (question: string): Promise<string> => {
    if (!apiKey) {
        console.warn('GEMINI_API_KEY is not set. AI feature will not work correctly.');
        return 'API_KEY_MISSING';
    }

    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash-lite' });
        const prompt = `Answer the following question in a SINGLE word only. No punctuation, just the word. Question: ${question}`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        return text.trim().split(/\s+/)[0] || 'Unknown';
    } catch (error: any) {
        console.error('Error fetching AI response:', error.message || error);
        return 'Error';
    }
};
