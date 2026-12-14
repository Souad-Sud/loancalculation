
import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    // Check authentication
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Please log in to use SmartLoan AI." },
        { status: 401 }
      );
    }

    // Check Gemini API key
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is missing." },
        { status: 500 }
      );
    }

    const body = await request.json();

    const {
      propertyPrice,
      depositAmount,
      mortgageAmount,
      annualInterestRate,
      loanDurationYears,
      monthlyPayment,
      currentAge,
      retirementAge,
      remainingBalanceAtRetirement,
    } = body;

    const numbers = [
      propertyPrice,
      depositAmount,
      mortgageAmount,
      annualInterestRate,
      loanDurationYears,
      monthlyPayment,
      currentAge,
      retirementAge,
      remainingBalanceAtRetirement,
    ];

    if (
      numbers.some(
        (value) =>
          typeof value !== "number" || !Number.isFinite(value)
      ) ||
      propertyPrice <= 0 ||
      depositAmount < 0 ||
      depositAmount > propertyPrice ||
      mortgageAmount < 0 ||
      annualInterestRate < 0 ||
      loanDurationYears <= 0 ||
      monthlyPayment < 0 ||
      remainingBalanceAtRetirement < 0
    ) {
      return NextResponse.json(
        { error: "Invalid mortgage data." },
        { status: 400 }
      );
    }

    // Connect to Gemini
    const genAI = new GoogleGenAI({ apiKey });

    const prompt = `
You are SmartLoan AI, a helpful mortgage education assistant.

Analyze the following mortgage:

Property price: ${propertyPrice} SEK
Deposit: ${depositAmount} SEK
Mortgage amount: ${mortgageAmount} SEK
Annual interest rate: ${annualInterestRate}%
Loan duration: ${loanDurationYears} years
Estimated monthly payment: ${monthlyPayment} SEK
Current age: ${currentAge || "Not provided"}
Retirement age: ${retirementAge || "Not provided"}
Remaining mortgage at retirement: ${remainingBalanceAtRetirement} SEK

Provide a clear analysis with these sections:

1. Mortgage overview
2. Deposit assessment
3. Monthly payment explanation
4. Loan duration assessment
5. Retirement planning
6. Suggestions for improving the mortgage plan

Important:
- Use simple and friendly language.
- Do not invent income or expenses.
- Do not claim that the mortgage is affordable without income and expense information.
- Treat all calculations as estimates.
- The calculator uses straight-line principal repayment and interest based on the original loan amount. It is not a standard amortizing mortgage calculation.
- Explain retirement details only when ages are provided.
- Do not claim to be a financial advisor.
- This is educational information, not professional financial advice.
`;

    const result = await genAI.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    return NextResponse.json({
      analysis: result.text || "No analysis was generated.",
    });
  } catch (error) {
    console.error("Mortgage advisor error:", error);

    return NextResponse.json(
      {
        error: "Unable to analyze your mortgage right now.",
      },
      { status: 500 }
    );
  }
}
