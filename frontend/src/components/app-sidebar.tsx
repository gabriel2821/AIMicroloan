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

  const handleLogout = async () => {
    logoutUser(navigate); // Pass it in!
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
      <SidebarFooter className="group-data-[collapsible=icon]:hidden p-4">
        <Button
          variant="ghost"
          className="w-full justify-start group-data-[collapsible=icon]:justify-center text-red-500 ..."
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span className="group-data-[collapsible=icon]:hidden ml-2">Logout</span>
        </Button>
        <div className="text-xs text-slate-500 text-center whitespace-nowrap cursor-pointer">
          © 2026 Microloan AI
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
