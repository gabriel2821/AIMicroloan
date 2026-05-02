import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useLocation } from "react-router-dom"
import LoanSimulator from "./simulator"

function Result() {
  const location = useLocation()
  const { result } = location.state || {} // get state from router

  if (!result) {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>No result available</CardTitle>
          </CardHeader>
        </Card>
        <LoanSimulator />
      </div>
    )
  }

  return (
    <div className="space-y-6">

      {result && (

        <Card className="border-0 shadow-2xl bg-white/70 backdrop-blur-xl dark:bg-neutral-900/70 overflow-hidden">
          <CardHeader className="space-y-3 pb-6 pt-4">
            <CardTitle className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">
              Loan Eligibility Result
            </CardTitle>
            <CardDescription className="text-base md:text-lg text-muted-foreground">
              Here's what our AI analysis says about your loan eligibility.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-lg"><strong>Score:</strong> {result.score}</p>
              <p className="text-lg">
                <strong>Status: </strong>
                <span className={
                  result.status === 'Approved' ? 'text-green-500 font-bold' :
                    result.status === 'Rejected' ? 'text-red-500 font-bold' :
                      'text-yellow-500 font-bold'
                }>
                  {result.status}
                </span>
              </p>
              <p className="text-lg"><strong>DTI:</strong> {result.dti}</p>
              <p className="text-lg"><strong>Disposable Income:</strong> {result.disposableIncome}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default Result