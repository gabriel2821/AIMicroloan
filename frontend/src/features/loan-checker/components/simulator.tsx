import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { DollarSign, Calendar, Percent } from "lucide-react";

export default function LoanSimulator() {
    const [loanAmount, setLoanAmount] = useState<number>(5000);
    const [durationMonths, setDurationMonths] = useState<number>(12);
    const [interestRate, setInterestRate] = useState<number>(5);

    // Standard Amortization Formula for Monthly Payment
    const calculateMonthlyPayment = () => {
        if (interestRate === 0) return loanAmount / durationMonths;
        const monthlyRate = interestRate / 100 / 12;
        const payment =
            (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, durationMonths)) /
            (Math.pow(1 + monthlyRate, durationMonths) - 1);
        return payment;
    };

    const monthlyPayment = calculateMonthlyPayment();
    const totalRepayment = monthlyPayment * durationMonths;

    return (
        <div className="w-full max-w-3xl mx-auto pb-4 md:pb-8">
            <Card className="border-0 shadow-2xl bg-white/70 backdrop-blur-xl dark:bg-neutral-900/70 overflow-hidden">
                <CardHeader className="space-y-3 pb-6 pt-4 text-center">
                    <CardTitle className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                        Loan Simulator
                    </CardTitle>
                    <CardDescription className="text-base md:text-lg text-muted-foreground">
                        Adjust the sliders below to see your estimated monthly payments.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                    {/* Metrics Display */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-emerald-50 dark:bg-emerald-950/30 p-6 rounded-2xl border border-emerald-100 dark:border-emerald-900/50 flex flex-col items-center justify-center transition-all hover:shadow-lg">
                            <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mb-2 uppercase tracking-wider">
                                Monthly Payment
                            </p>
                            <p className="text-4xl font-black text-emerald-700 dark:text-emerald-300">
                                ${monthlyPayment.toFixed(2)}
                            </p>
                        </div>
                        <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center transition-all hover:shadow-lg">
                            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wider">
                                Total Repayment
                            </p>
                            <p className="text-3xl font-bold text-slate-700 dark:text-slate-200">
                                ${totalRepayment.toFixed(2)}
                            </p>
                        </div>
                    </div>

                    {/* Sliders */}
                    <div className="space-y-6 pt-4">
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <Label className="flex items-center gap-2 text-base font-semibold">
                                    <DollarSign className="w-5 h-5 text-sky-500" /> Loan Amount
                                </Label>
                                <span className="font-bold text-lg">${loanAmount.toLocaleString()}</span>
                            </div>
                            <Slider
                                value={[loanAmount]}
                                onValueChange={(val) => setLoanAmount(Array.isArray(val) ? val[0] : val)}
                                max={50000}
                                min={500}
                                step={100}
                                className="w-full"
                            />
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <Label className="flex items-center gap-2 text-base font-semibold">
                                    <Calendar className="w-5 h-5 text-blue-500" /> Duration (Months)
                                </Label>
                                <span className="font-bold text-lg">{durationMonths} months</span>
                            </div>
                            <Slider
                                value={[durationMonths]}
                                onValueChange={(val) => setDurationMonths(Array.isArray(val) ? val[0] : val)}
                                max={72}
                                min={6}
                                step={6}
                                className="w-full"
                            />
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <Label className="flex items-center gap-2 text-base font-semibold">
                                    <Percent className="w-5 h-5 text-purple-500" /> Interest Rate
                                </Label>
                                <span className="font-bold text-lg">{interestRate}%</span>
                            </div>
                            <Slider
                                value={[interestRate]}
                                onValueChange={(val) => setInterestRate(Array.isArray(val) ? val[0] : val)}
                                max={20}
                                min={1}
                                step={0.5}
                                className="w-full"
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
