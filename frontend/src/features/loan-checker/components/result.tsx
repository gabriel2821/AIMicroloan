import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useLocation, useNavigate } from "react-router-dom"
import { ExternalLink, Landmark, Percent } from "lucide-react"
import LoanSimulator from "./simulator"

function Result() {
  const location = useLocation()
  const navigate = useNavigate()
  const { result } = location.state || {} // get state from router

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
              <p className={`text-xl font-bold ${eligibility.status === 'Approved' ? 'text-green-500' :
                eligibility.status === 'Rejected' ? 'text-red-500' :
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