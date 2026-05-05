import History from '../components/History'
import StateCard from '../components/StateCard'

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