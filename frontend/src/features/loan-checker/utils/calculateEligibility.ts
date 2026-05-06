import type { LoanData } from "@/types/LoanData";
import bankData from "@/data/bank";

export const calculateEligibility = (data: LoanData) => {
  const monthlyIncome = parseFloat(data.monthlyIncome) || 0;
  const monthlyExpenses = parseFloat(data.monthlyExpenses) || 0;
  const existingDebts = parseFloat(data.existingDebts) || 0;
  const loanAmountRequested = parseFloat(data.loanAmountRequested) || 0;

  // Calculate Disposable Income
  const totalOutFlow = monthlyExpenses + existingDebts;
  const disposableIncome = monthlyIncome - totalOutFlow;

  // Calculate DTI (Debt-to-income) - Handle division by zero
  const dti = monthlyIncome > 0 ? (totalOutFlow / monthlyIncome) * 100 : 100;

  // Scoring calculation (start at 100 and deduct)
  let score = 100;

  // Income protection
  if (monthlyIncome <= 0) score -= 100;

  // DTI impact
  if (dti > 50) score -= 40;
  else if (dti > 35) score -= 20;

  // Loan-to-income impact
  const yearlyIncome = monthlyIncome * 12;
  const lti = yearlyIncome > 0 ? loanAmountRequested / yearlyIncome : 1;
  if (lti > 3) score -= 30;
  else if (lti > 0.15) score -= 15;

  // Determine status
  let status: "Eligible" | "Ineligible" = "Ineligible";
  if (score >= 70) status = "Eligible";

  // AI Insights and Tips (Now handled by Gemini API)
  const insights: string[] = [];
  const tips: string[] = [];

  return {
    score,
    status,
    dti: dti.toFixed(2),
    disposableIncome: disposableIncome.toFixed(2),
    insights,
    tips
  };
};

export const getRecommendedBanks = (data: LoanData) => {
  // 1. Run your existing eligibility check
  const eligibility = calculateEligibility(data);
  const requestedAmount = parseFloat(data.loanAmountRequested) || 0;

  // 2. If the score is too low, return no banks
  if (eligibility.status === "Ineligible") {
    return {
      eligibility,
      recommendations: [],
    };
  }

  // 3. Filter the bank array based on user requirements
  const recommendations = bankData.filter((b: any) => {
    return (
      requestedAmount >= b.minLoanAmount &&
      requestedAmount <= b.maxLoanAmount &&
      b.isActive
    );
  });

  // 4. Sort recommendations by lowest interest rate
  const sortedRecommendations = recommendations.sort(
    (a, b) => a.interestRate - b.interestRate,
  );

  return {
    eligibility,
    recommendations: sortedRecommendations,
  };
};
