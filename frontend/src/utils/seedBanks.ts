import { db } from "@/config/firebase";
import { collection, addDoc, getDocs, query, limit } from "firebase/firestore";
import bankData from "@/data/bank";

export const seedBanks = async () => {
  try {
    // Check if banks already exist to avoid duplicates
    const banksRef = collection(db, "banks");
    const q = query(banksRef, limit(1));
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
      console.log("Banks already seeded.");
      return "Banks already seeded.";
    }

    console.log("Seeding banks...");
    for (const bank of bankData) {
      await addDoc(banksRef, {
        ...bank,
        createdAt: new Date(),
      });
      console.log(`Added bank: ${bank.name}`);
    }
    console.log("Seeding complete!");
    return "Seeding complete!";
  } catch (error) {
    console.error("Error seeding banks:", error);
    throw error;
  }
};
