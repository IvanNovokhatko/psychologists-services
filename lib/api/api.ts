import { ref, query, get, limitToFirst, startAfter, orderByKey } from "firebase/database";
import { db } from "@/lib/api/firebase";
import toast from 'react-hot-toast';
import type { Psychologist } from "@/types/psychologist";

export async function getPsychologists(): Promise<Psychologist[]> {

  const PER_PAGE = 3;
    
  try {
    const snapshot = await get(query(ref(db, 'psychologists'), orderByKey(), limitToFirst(PER_PAGE)));

      if (snapshot.exists()) {
        return Object.values(snapshot.val());
      } else {
        toast.error("No data available")
        return []
      }
    } catch (error) {
      toast.error("Something went wrong")
      return []
    };
};