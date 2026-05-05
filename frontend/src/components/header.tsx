import { useEffect, useState } from "react"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Bell } from "lucide-react"
import { auth } from "@/config/firebase"
import { onAuthStateChanged, type User } from "firebase/auth"

export function Header() {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
    })
    return () => unsubscribe()
  }, [])

  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-4 border-b border-slate-200 bg-white/70 px-4 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/70">
      <SidebarTrigger className="-ml-1" />
      <div className="flex-1"></div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-sm font-semibold text-slate-800 dark:text-slate-100 pr-12">
              {user?.displayName || (user?.email ? user.email.split('@')[0] : 'Guest')}
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}
