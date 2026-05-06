import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useLocation, useNavigate } from "react-router-dom"
import { ExternalLink, Landmark, Percent, Info, Lightbulb, Sparkles } from "lucide-react"
import LoanSimulator from "./simulator"
import { getGeminiExplanation } from "@/config/gemini"
import { useEffect, useState } from "react"

function Result() {
  const location = useLocation()
  const navigate = useNavigate()
  const { result, loanData } = location.state || {} // get state from router
  const [geminiData, setGeminiData] = useState<{ explanation: string, tips: string[] } | null>(null);
  const [geminiLoading, setGeminiLoading] = useState(true);

  useEffect(() => {
    const fetchExplanation = async () => {
      if (loanData && result) {
        setGeminiLoading(true);
        const data = await getGeminiExplanation(loanData, result);
        setGeminiData(data);
        setGeminiLoading(false);
      }
    };
    fetchExplanation();
  }, [loanData, result]);

  if (!result || !result.eligibility) {
    return (
      <div className="space-y-6 w-full max-w-3xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>No result available</CardTitle>
            <CardDescription>Please fill out the loan application form first.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => navigate("/")}>Go to Form</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const { eligibility, recommendations } = result;

  return (
    <div className="space-y-8 w-full max-w-4xl mx-auto pb-8">
      {/* ELIGIBILITY SUMMARY CARD */}
      <Card className="border-0 shadow-2xl bg-white/70 backdrop-blur-xl dark:bg-neutral-900/70 overflow-hidden">
        <CardHeader className="space-y-3 pb-6 pt-4 text-center">
          <CardTitle className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">
            AI Analysis Result
          </CardTitle>
          <CardDescription className="text-base md:text-lg text-muted-foreground">
            Based on your financial profile, here is our decision.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl">
              <p className="text-sm text-slate-500 mb-1 font-semibold">Status</p>
              <p className={`text-xl font-bold ${eligibility.status === 'Eligible' ? 'text-green-500' :
                eligibility.status === 'Ineligible' ? 'text-red-500' :
                  'text-yellow-500'
                }`}>
                {eligibility.status}
              </p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl">
              <p className="text-sm text-slate-500 mb-1 font-semibold">Score</p>
              <p className="text-xl font-bold">{eligibility.score} / 100</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl">
              <p className="text-sm text-slate-500 mb-1 font-semibold">DTI Ratio</p>
              <p className="text-xl font-bold">{eligibility.dti}%</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl">
              <p className="text-sm text-slate-500 mb-1 font-semibold">Disposable Income</p>
              <p className="text-xl font-bold">${eligibility.disposableIncome}</p>
            </div>
          </div>
        </CardContent>
      </Card>
      {/* AI INSIGHTS & SUGGESTIONS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Gemini Explanation */}
        <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-white dark:from-slate-900 dark:to-slate-950 backdrop-blur-md border border-blue-100 dark:border-blue-900/30">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-500 animate-pulse" />
              <CardTitle className="text-lg">AI Financial Analysis</CardTitle>
            </div>
            {geminiLoading && <div className="animate-spin h-4 w-4 border-2 border-blue-500 border-t-transparent rounded-full" />}
          </CardHeader>
          <CardContent className="space-y-3">
            {geminiLoading ? (
              <div className="space-y-2">
                <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-full animate-pulse" />
                <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-5/6 animate-pulse" />
                <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-4/6 animate-pulse" />
              </div>
            ) : geminiData ? (
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {geminiData.explanation}
              </p>
            ) : (
              <div className="space-y-2">
                {eligibility.insights && eligibility.insights.length > 0 ? (
                  eligibility.insights.map((insight: string, i: number) => (
                    <p key={i} className="text-sm text-slate-600 dark:text-slate-400 flex gap-2">
                      <span className="text-blue-500 font-bold">•</span>
                      {insight}
                    </p>
                  ))
                ) : (
                  <p className="text-sm text-slate-500 italic">Detailed AI analysis is currently unavailable. Please try again in a moment.</p>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* AI Recommendations */}
        <Card className="border-0 shadow-lg bg-white/50 backdrop-blur-md dark:bg-neutral-800/50">
          <CardHeader className="pb-2 flex flex-row items-center gap-2">
            <Lightbulb className="w-5 h-5 text-amber-500" />
            <CardTitle className="text-lg">AI Recommendations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {geminiLoading ? (
              <div className="space-y-2">
                <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-full animate-pulse" />
                <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-full animate-pulse" />
                <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-full animate-pulse" />
              </div>
            ) : geminiData?.tips ? (
              <ul className="space-y-2">
                {geminiData.tips.map((tip: string, i: number) => (
                  <li key={i} className="text-sm flex gap-2 text-slate-600 dark:text-slate-400">
                    <span className="text-amber-500 font-bold">→</span>
                    {tip}
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="space-y-2">
                {eligibility.tips && eligibility.tips.length > 0 ? (
                  eligibility.tips.map((tip: string, i: number) => (
                    <li key={i} className="text-sm flex gap-2 text-slate-600 dark:text-slate-400">
                      <span className="text-amber-500 font-bold">→</span>
                      {tip}
                    </li>
                  ))
                ) : (
                  <p className="text-sm text-slate-500 italic">No specific recommendations at this time. Focus on maintaining a healthy credit profile.</p>
                )}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>



      {/* RECOMMENDED BANKS SECTION */}
      {recommendations && recommendations.length > 0 ? (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 px-1">
            Top Bank Matches
          </h2>
          <p className="text-slate-500 px-1">
            Our AI has analyzed the market and found these banks that fit your requested amount with the best interest rates.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendations.slice(0, 4).map((bank: any, index: number) => (
              <Card key={index} className="flex flex-col hover:shadow-lg transition-all border-slate-200 dark:border-slate-800">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl flex items-center gap-2">
                        <Landmark className="w-5 h-5 text-blue-500" />
                        {bank.shortName}
                      </CardTitle>
                      <CardDescription className="mt-1">{bank.type.replace("_", " ").toUpperCase()}</CardDescription>
                    </div>
                    <div className="bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-400 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                      {bank.interestRate / 100} <Percent className="w-3 h-3" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {bank.description}
                  </p>
                </CardContent>
                <CardFooter>
                  <Button
                    variant="outline"
                    className="w-full gap-2"
                    onClick={() => window.open(bank.website, "_blank")}
                  >
                    Visit Website <ExternalLink className="w-4 h-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      ) : eligibility.status === "Rejected" ? (
        <Card className="bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900">
          <CardContent className="pt-6 text-center">
            <h3 className="text-lg font-bold text-red-700 dark:text-red-400 mb-2">No Recommendations Available</h3>
            <p className="text-red-600/80 dark:text-red-400/80">
              Unfortunately, your current financial profile does not meet the minimum requirements for our partner banks. Try lowering your requested loan amount or improving your Debt-to-Income ratio.
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card className="bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900">
          <CardContent className="pt-6 text-center">
            <h3 className="text-lg font-bold text-amber-700 dark:text-amber-400 mb-2">No Perfect Match Found</h3>
            <p className="text-amber-600/80 dark:text-amber-400/80">
              You are eligible for a loan, but we couldn't find a partner bank that supports the exact amount you requested. Try adjusting your loan amount (our partners typically offer loans between $3,000 and $100,000).
            </p>
          </CardContent>
        </Card>
      )}

      {/* LOAN SIMULATOR */}
      <div className="pt-8">
        {/*<LoanSimulator />*/}
      </div>

    </div>
  )
}

export default Result