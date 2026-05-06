import { GoogleGenerativeAI } from "@google/generative-ai";

// Replace with your actual Gemini API Key
const GEMINI_API_KEY = "AIzaSyBUOitqEjP7A8SC51gKII9QfsLByBspM6c";

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

export const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

export const getGeminiExplanation = async (loanData: any, result: any) => {
  try {
    const prompt = `
      You are a professional Financial Advisor AI. 
      Based on the following loan application data and our preliminary analysis, provide a concise explanation of why the user is ${result.eligibility.status} and 3 specific, actionable tips to improve their financial profile.
      
      User Data:
      - Monthly Income: $${loanData.monthlyIncome}
      - Monthly Expenses: $${loanData.monthlyExpenses}
      - Existing Debts: $${loanData.existingDebts}
      - Loan Amount Requested: $${loanData.loanAmountRequested}
      - Loan Purpose: ${loanData.loanPurpose}
      
      Analysis Result:
      - Eligibility Score: ${result.eligibility.score}/100
      - Debt-to-Income (DTI) Ratio: ${result.eligibility.dti}%
      - Disposable Income: $${result.eligibility.disposableIncome}
      
      Please format your response as a JSON object with two keys:
      "explanation": (a short paragraph explaining the decision)
      "tips": (an array of 3 strings with actionable advice)
      
      Only return the JSON object, nothing else.
    `;

    const result_ai = await model.generateContent(prompt);
    const response = await result_ai.response;
    const text = response.text();

    // Clean the response in case of markdown formatting
    const jsonStr = text.replace(/```json|```/g, "").trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
};
