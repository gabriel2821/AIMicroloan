import { SidebarTrigger } from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Bell } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-4 border-b border-slate-200 bg-white/70 px-4 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/70">
      <SidebarTrigger className="-ml-1" />
      <div className="flex-1"></div>
      <div className="flex items-center gap-4">
        <button className="text-slate-500 hover:text-blue-600 transition-colors">
          <Bell className="h-5 w-5" />
          <span className="sr-only">Notifications</span>
        </button>
        <Avatar className="h-9 w-9 border border-slate-200 dark:border-slate-800">
          <AvatarImage src="https://github.com/shadcn.png" alt="@user" />
          <AvatarFallback>US</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
