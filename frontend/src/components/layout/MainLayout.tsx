import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { Header } from "@/components/header"
import { Outlet } from "react-router-dom"

export function MainLayout() {
    return (
        <SidebarProvider>
            <div className="flex min-h-screen w-full bg-slate-50 dark:bg-slate-950">
                <AppSidebar />
                <div className="flex flex-1 flex-col overflow-hidden">
                    <Header />
                    <main className="flex-1 overflow-y-auto px-4 pb-4 pt-2 md:px-6 md:pb-6 md:pt-4 lg:px-8 lg:pb-8 lg:pt-6">
                        <Outlet /> {/* This is where the children routes will render */}
                    </main>
                </div>
            </div>
        </SidebarProvider>
    )
}