import History from '../components/History'
import StateCard from '../components/StateCard'
import { Button } from '@/components/ui/button'
import { Database } from 'lucide-react'
import { seedBanks } from '@/utils/seedBanks'
import { toast } from 'sonner'

function Dashboard() {
    return (
        <div className="space-y-8 w-full mx-auto pb-10">
            <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="font-extrabold text-3xl md:text-4xl tracking-tight bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">
                            Dashboard
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400">
                            Overview of your AI loan eligibility checks and history.
                        </p>
                    </div>
                    <Button 
                        variant="outline" 
                        size="sm"
                        onClick={async () => {
                            try {
                                const msg = await seedBanks();
                                toast.success(msg);
                            } catch (e) {
                                toast.error("Failed to seed banks");
                            }
                        }}
                        className="gap-2"
                    >
                        <Database className="h-4 w-4" />
                        Seed Banks
                    </Button>
                </div>
            </div>

            {/* Stats Overview */}
            <StateCard />

            {/* Application History Table */}
            <History />
        </div>
    )
}

export default Dashboard