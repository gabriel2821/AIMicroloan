import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useEffect, useState } from "react"
import { getDocs, collection, query, orderBy, where, deleteDoc, doc } from "firebase/firestore"
import { db, auth } from "@/config/firebase"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Eye, Trash2 } from "lucide-react"
import { toast } from "sonner"

// Define the interface for your history items
interface LoanHistoryItem {
    id: string;
    loanAmountRequested: string;
    loanPurpose: string;
    result: any; // Using any or a more detailed type to hold the complex result object
    createdAt: any;
}

function History() {
    const [history, setHistory] = useState<LoanHistoryItem[]>([])
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged((user) => {
            if (user) {
                fetchHistory(user.uid);
            } else {
                setLoading(false);
                setHistory([]);
            }
        });

        const fetchHistory = async (userId: string) => {
            try {
                const q = query(
                    collection(db, 'loanRequests'),
                    where('userId', '==', userId),
                    orderBy('createdAt', 'desc')
                );
                const querySnapshot = await getDocs(q);
                const historyData = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                })) as LoanHistoryItem[];
                setHistory(historyData);
            } catch (error) {
                console.error("Error fetching history:", error);
            } finally {
                setLoading(false);
            }
        };

        return () => unsubscribe();
    }, []);

    const handleReview = (item: LoanHistoryItem) => {
        // Navigate to the result page and pass BOTH the result and the original loan data
        navigate("/result", { state: { result: item.result, loanData: item } });
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this application history?")) return;

        try {
            await deleteDoc(doc(db, "loanRequests", id));
            setHistory(prev => prev.filter(item => item.id !== id));
            toast.success("Application history deleted successfully");
        } catch (error) {
            console.error("Error deleting document: ", error);
            toast.error("Failed to delete history.");
        }
    };

    return (
        <Card className="w-full mx-auto shadow-xl border-0 bg-white/70 backdrop-blur-xl dark:bg-neutral-900/70">
            <CardHeader>
                <CardTitle className="text-2xl font-bold bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">
                    Application History
                </CardTitle>
            </CardHeader>
            <CardContent className="overflow-x-auto">
                {loading ? (
                    <div className="flex justify-center p-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    </div>
                ) : history.length === 0 ? (
                    <p className="text-muted-foreground text-center p-8">No history found.</p>
                ) : (
                    <table className="w-full text-sm text-left border-collapse">
                        <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-800/50 dark:text-slate-400">
                            <tr>
                                <th scope="col" className="px-6 py-3 rounded-l-lg">Date</th>
                                <th scope="col" className="px-6 py-3">Loan Amount</th>
                                <th scope="col" className="px-6 py-3">Purpose</th>
                                <th scope="col" className="px-6 py-3">Status</th>
                                <th scope="col" className="px-6 py-3">Score</th>
                                <th scope="col" className="px-6 py-3 text-right rounded-r-lg">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {history.map((item) => {
                                const status = item.result?.eligibility?.status || item.result?.status;
                                const score = item.result?.eligibility?.score;
                                const dateString = item.createdAt?.toDate ? item.createdAt.toDate().toLocaleDateString() : 'Unknown';

                                return (
                                    <tr key={item.id} className="bg-white dark:bg-transparent border-b dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-200 whitespace-nowrap">
                                            {dateString}
                                        </td>
                                        <td className="px-6 py-4 font-bold text-slate-700 dark:text-slate-300">
                                            ${item.loanAmountRequested}
                                        </td>
                                        <td className="px-6 py-4 capitalize">
                                            {item.loanPurpose?.replace('-', ' ') || "Personal"}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${status === 'Eligible' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                                : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
                                                {status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            {score}
                                        </td>
                                        <td className="px-6 py-4 text-right flex justify-end gap-2">
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 dark:hover:bg-blue-900/30"
                                                onClick={() => handleReview(item)}
                                            >
                                                <Eye className="w-4 h-4 mr-2" />
                                                Review
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/30"
                                                onClick={() => handleDelete(item.id)}
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                )}
            </CardContent>
        </Card>
    )
}

export default History