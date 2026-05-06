import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Calculator, LayoutDashboard, LogOut, Settings, User } from "lucide-react"
import { useLocation, Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"
import { logoutUser } from "@/features/auth/utils/utils";
import { useEffect, useState } from "react";
import { auth } from "@/config/firebase";
import { onAuthStateChanged, type User as FirebaseUser } from "firebase/auth";


const items = [
  {
    title: "Dashboard",
    url: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Loan Checker",
    url: "/loanChecker",
    icon: Calculator,
  },
  //{
  //  title: "Profile",
  //  url: "#",
  //  icon: User,
  //},
  //{
  //  title: "Settings",
  //  url: "#",
  //  icon: Settings,
  //},
]

export function AppSidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState<FirebaseUser | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    logoutUser(navigate);
  }


  return (
    <Sidebar collapsible="icon" className="border-r border-slate-200 dark:border-slate-800">
      <SidebarHeader className="group-data-[collapsible=icon]:p-2 p-6 transition-all">
        <div className="flex items-center gap-2 font-bold text-xl text-blue-600 dark:text-blue-500 overflow-hidden whitespace-nowrap">
          <Calculator className="h-6 w-6 shrink-0" />
          <span className="group-data-[collapsible=icon]:hidden">Microloan AI</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-slate-500">Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                // Check if the current path matches the item URL
                const isActive = location.pathname === item.url;

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton render={<Link to={item.url} />} isActive={isActive} tooltip={item.title}>
                      <item.icon className="h-4 w-4 shrink-0" />
                      <span className="group-data-[collapsible=icon]:hidden">{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t border-slate-200 dark:border-slate-800">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton 
              size="lg" 
              className="w-full justify-start hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/30 dark:hover:text-red-400 transition-colors group"
              onClick={handleLogout}
            >
              <User className="h-4 w-4 shrink-0 group-hover:hidden" />
              <LogOut className="h-4 w-4 shrink-0 hidden group-hover:block" />
              <div className="flex flex-col items-start text-left overflow-hidden group-data-[collapsible=icon]:hidden ml-2">
                <span className="text-sm font-semibold truncate w-full group-hover:hidden">
                  {user?.displayName || (user?.email ? user.email.split('@')[0] : 'Guest')}
                </span>
                <span className="text-sm font-semibold truncate w-full hidden group-hover:block">
                  Logout
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
