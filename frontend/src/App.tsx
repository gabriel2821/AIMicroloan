import { Routes, Route } from "react-router-dom"
import { TooltipProvider } from "@/components/ui/tooltip"
import { MainLayout } from "@/components/layout/MainLayout"
import Home from "@/features/loan-checker/pages/Home"
import Result from "./features/loan-checker/components/result"
import Dashboard from "./features/loan-checker/pages/Dashboard"
import SignUp from "./features/auth/SignUp"
import Login from "./features/auth/Login"
import { Toaster } from "sonner"


import { ProtectedRoute } from "./components/ProtectedRoute"

function App() {
  return (
    <TooltipProvider>
      <Toaster richColors position="top-center" />
      <Routes>
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Routes (With Sidebar) */}
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/loanChecker" element={<Home />} />
            <Route path="/result" element={<Result />} />
          </Route>
        </Route>
      </Routes>
    </TooltipProvider>
  )
}

export default App