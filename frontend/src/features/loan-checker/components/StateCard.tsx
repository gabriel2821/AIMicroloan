import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useEffect, useState } from "react"
import { getDocs, collection, query, where } from "firebase/firestore"
import { db, auth } from "@/config/firebase"
import { FileText, CheckCircle, XCircle } from "lucide-react"

export default function StateCard() {
    const [stats, setStats] = useState({ total: 0, eligible: 0, ineligible: 0 })
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged((user) => {
            if (user) {
                fetchStats(user.uid);
            } else {
                setLoading(false);
                setStats({ total: 0, eligible: 0, ineligible: 0 });
            }
        });

        const fetchStats = async (userId: string) => {
            try {
                const q = query(
                    collection(db, 'loanRequests'),
                    where('userId', '==', userId)
                );
                const querySnapshot = await getDocs(q);
                let total = 0;
                let eligible = 0;
                let ineligible = 0;

                querySnapshot.forEach((doc) => {
                    const data = doc.data();
                    const status = data.result?.eligibility?.status || data.result?.status;

                    total++;
                    if (status === 'Eligible') eligible++;
                    if (status === 'Ineligible') ineligible++;
                });

                setStats({ total, eligible, ineligible });
            } catch (error) {
                console.error("Error fetching stats:", error);
            } finally {
                setLoading(false);
            }
        };

        return () => unsubscribe();
    }, []);

    return (
        <div className="grid gap-4 md:grid-cols-3 mb-8 w-full">
            <Card className="bg-white/70 backdrop-blur-xl dark:bg-neutral-900/70 border-0 shadow-lg transition-transform hover:scale-105 duration-300">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Total Checks</CardTitle>
                    <FileText className="h-5 w-5 text-blue-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-4xl font-black text-slate-800 dark:text-slate-100">{loading ? '0' : stats.total}</div>
                </CardContent>
            </Card>

            <Card className="bg-white/70 backdrop-blur-xl dark:bg-neutral-900/70 border-0 shadow-lg transition-transform hover:scale-105 duration-300">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Eligible</CardTitle>
                    <CheckCircle className="h-5 w-5 text-emerald-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-4xl font-black text-emerald-600 dark:text-emerald-400">{loading ? '0' : stats.eligible}</div>
                </CardContent>
            </Card>

            <Card className="bg-white/70 backdrop-blur-xl dark:bg-neutral-900/70 border-0 shadow-lg transition-transform hover:scale-105 duration-300">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Ineligible</CardTitle>
                    <XCircle className="h-5 w-5 text-red-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-4xl font-black text-red-600 dark:text-red-400">{loading ? '0' : stats.ineligible}</div>
                </CardContent>
            </Card>
        </div>
    )
}
