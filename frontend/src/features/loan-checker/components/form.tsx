import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calculator, Briefcase, CircleDollarSign, WalletCards, Banknote, FileText, Send } from "lucide-react"
import type { LoanData } from "@/types/LoanData";
import { db, auth } from "@/config/firebase"
import { collection, addDoc } from "firebase/firestore";
import { getRecommendedBanks } from "../utils/calculateEligibility";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";


const INITIAL_STATE: LoanData = {
    age: "",
    employmentType: "",
    monthlyIncome: "",
    monthlyExpenses: "",
    existingDebts: "",
    loanAmountRequested: "",
    loanPurpose: ""
};

export default function LoanForm() {
    const [formData, setFormData] = useState<LoanData>(INITIAL_STATE)
    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData({ ...formData, [name]: value })
    }

    const handleSelectChange = (name: string, value: string) => {
        setFormData({ ...formData, [name]: value })
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        // 1. Calculate the result first
        const eligibilityResult = getRecommendedBanks(formData);

        // 2. Get current user
        const user = auth.currentUser;
        if (!user) {
            toast.error("You must be logged in to submit a request");
            return;
        }

        try {
            const docRef = await addDoc(collection(db, "loanRequests"), {
                ...formData,
                userId: user.uid,
                result: eligibilityResult,
                createdAt: new Date()
            });
            setFormData(INITIAL_STATE)
            console.log("Document written with ID: ", docRef.id);

            //navigate to result page and pass the formData and result
            navigate("/result", { state: { result: eligibilityResult, loanData: formData } });

        } catch (e) {
            console.error("Error adding document: ", e);
        }
    }

    return (
        <div className="w-full max-w-3xl mx-auto pb-4 md:pb-8">
            <Card className="border-0 shadow-2xl bg-white/70 backdrop-blur-xl dark:bg-neutral-900/70 overflow-hidden">
                <CardHeader className="space-y-3 pb-6 pt-4">
                    <CardTitle className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">
                        Check Loan Eligibility
                    </CardTitle>
                    <CardDescription className="text-base md:text-lg text-muted-foreground">
                        Fill in your financial details below to see what you qualify for in minutes.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                            {/* Age */}
                            <div className="space-y-3">
                                <Label htmlFor="age" className="flex items-center gap-2 text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                                    <Calculator className="w-4 h-4 text-sky-500" />
                                    Age
                                </Label>
                                <Input
                                    type="number"
                                    id="age"
                                    name="age"
                                    value={formData.age}
                                    onChange={handleChange}
                                    placeholder="e.g. 28"
                                    className="h-12 text-base transition-all border-neutral-200 dark:border-neutral-800 focus:border-blue-500 focus:ring-blue-500 shadow-sm"
                                />
                            </div>

                            {/* Employment Type */}
                            <div className="space-y-3">
                                <Label htmlFor="employmentType" className="flex items-center gap-2 text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                                    <Briefcase className="w-4 h-4 text-sky-500" />
                                    Employment Type
                                </Label>
                                <Select value={formData.employmentType} onValueChange={(value) => handleSelectChange("employmentType", value)}>
                                    <SelectTrigger id="employmentType" className="h-12 text-base transition-all border-neutral-200 dark:border-neutral-800 focus:border-blue-500 focus:ring-blue-500 shadow-sm">
                                        <SelectValue placeholder="Select employment status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="full-time">Full-time Employed</SelectItem>
                                        <SelectItem value="part-time">Part-time Employed</SelectItem>
                                        <SelectItem value="self-employed">Self-employed</SelectItem>
                                        <SelectItem value="unemployed">Unemployed</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Monthly Income */}
                            <div className="space-y-3">
                                <Label htmlFor="monthlyIncome" className="flex items-center gap-2 text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                                    <CircleDollarSign className="w-4 h-4 text-blue-500" />
                                    Monthly Income ($)
                                </Label>
                                <Input
                                    type="number"
                                    id="monthlyIncome"
                                    name="monthlyIncome"
                                    value={formData.monthlyIncome}
                                    onChange={handleChange}
                                    placeholder="e.g. 5000"
                                    className="h-12 text-base transition-all border-neutral-200 dark:border-neutral-800 focus:border-blue-500 focus:ring-blue-500 shadow-sm"
                                />
                            </div>

                            {/* Monthly Expenses */}
                            <div className="space-y-3">
                                <Label htmlFor="monthlyExpenses" className="flex items-center gap-2 text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                                    <WalletCards className="w-4 h-4 text-blue-500" />
                                    Monthly Expenses ($)
                                </Label>
                                <Input
                                    type="number"
                                    id="monthlyExpenses"
                                    name="monthlyExpenses"
                                    value={formData.monthlyExpenses}
                                    onChange={handleChange}
                                    placeholder="e.g. 2000"
                                    className="h-12 text-base transition-all border-neutral-200 dark:border-neutral-800 focus:border-blue-500 focus:ring-blue-500 shadow-sm"
                                />
                            </div>

                            {/* Existing Debts */}
                            <div className="space-y-3">
                                <Label htmlFor="existingDebts" className="flex items-center gap-2 text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                                    <Banknote className="w-4 h-4 text-blue-500" />
                                    Existing Debts ($)
                                </Label>
                                <Input
                                    type="number"
                                    id="existingDebts"
                                    name="existingDebts"
                                    value={formData.existingDebts}
                                    onChange={handleChange}
                                    placeholder="e.g. 1500"
                                    className="h-12 text-base transition-all border-neutral-200 dark:border-neutral-800 focus:border-blue-500 focus:ring-blue-500 shadow-sm"
                                />
                            </div>

                            {/* Loan Amount Requested */}
                            <div className="space-y-3">
                                <Label htmlFor="loanAmountRequested" className="flex items-center gap-2 text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                                    <CircleDollarSign className="w-4 h-4 text-sky-500" />
                                    Loan Amount Requested ($)
                                </Label>
                                <Input
                                    type="number"
                                    id="loanAmountRequested"
                                    name="loanAmountRequested"
                                    value={formData.loanAmountRequested}
                                    onChange={handleChange}
                                    placeholder="e.g. 10000"
                                    className="h-12 text-base transition-all border-neutral-200 dark:border-neutral-800 focus:border-blue-500 focus:ring-blue-500 shadow-sm"
                                />
                            </div>
                        </div>

                        {/* Loan Purpose */}
                        <div className="space-y-3">
                            <Label htmlFor="loanPurpose" className="flex items-center gap-2 text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                                <FileText className="w-4 h-4 text-sky-500" />
                                Loan Purpose
                            </Label>
                            <Select value={formData.loanPurpose} onValueChange={(value) => handleSelectChange("loanPurpose", value)}>
                                <SelectTrigger id="loanPurpose" className="h-12 text-base transition-all border-neutral-200 dark:border-neutral-800 focus:border-blue-500 focus:ring-blue-500 shadow-sm">
                                    <SelectValue placeholder="What do you need the loan for?" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="debt-consolidation">Debt Consolidation</SelectItem>
                                    <SelectItem value="home-improvement">Home Improvement</SelectItem>
                                    <SelectItem value="business">Business</SelectItem>
                                    <SelectItem value="education">Education</SelectItem>
                                    <SelectItem value="vehicle">Vehicle Purchase</SelectItem>
                                    <SelectItem value="personal">Other Personal Reason</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="pt-6">
                            <Button
                                type="submit"
                                className="w-full h-14 text-lg font-bold text-white transition-all bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 shadow-md hover:shadow-xl hover:-translate-y-1 rounded-xl cursor-pointer"
                            >
                                AI Analyst
                                <Send className="w-5 h-5 ml-2" />
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}