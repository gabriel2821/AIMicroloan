import { auth } from "@/config/firebase";
import { signOut } from "firebase/auth";
import { toast } from "sonner";

export const logoutUser = async (navigate: (path: string) => void) => {
  try {
    await signOut(auth);
    toast.success("Logged out successfully");
    navigate("/login");
  } catch (error: any) {
    console.error("Logout Error:", error);
    toast.error("Failed to logout: " + error.message);
  }
};
