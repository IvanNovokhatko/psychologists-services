import { ref, query, get, set, remove, child, limitToFirst, limitToLast, orderByKey, orderByChild, startAfter, endBefore, startAt, endAt } from "firebase/database";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword , updateProfile, signOut } from "firebase/auth";
import { db, auth } from "@/lib/api/firebase";
import toast from 'react-hot-toast';
import type { Psychologist } from "@/types/psychologist";

export async function getPsychologists(PER_PAGE: number, filter: string | null, last?: Psychologist | null): Promise<Psychologist[]> {
  try {
    let q;
    const dbRef = ref(db, 'psychologists');
    const hasLast = last !== null && last !== undefined;

    switch (filter) {
      case 'z to a':
        q = hasLast ? query(dbRef, orderByChild('name'), endBefore(last.name, last.id), limitToLast(PER_PAGE))
          : query(dbRef, orderByChild('name'), limitToLast(PER_PAGE))
        break
      case 'less than 10':
        q = hasLast ? query(dbRef, orderByChild('price_per_hour'), startAfter(last.price_per_hour, last.id), endAt(10), limitToFirst(PER_PAGE))
          : query(dbRef, orderByChild('price_per_hour'), endAt(10), limitToFirst(PER_PAGE));
        break
      case 'greater than 10':
        q = hasLast ? query(dbRef, orderByChild('price_per_hour'), startAfter(last.price_per_hour, last.id), limitToFirst(PER_PAGE))
          : query(dbRef, orderByChild('price_per_hour'), startAt(10), limitToFirst(PER_PAGE));
        break
      case 'popular':
        q = hasLast ? query(dbRef, orderByChild('rating'), startAfter(last.rating, last.id), limitToFirst(PER_PAGE))
          : query(dbRef, orderByChild('rating'), startAt(4.5), limitToFirst(PER_PAGE));
        break
      case 'not popular':
        q = hasLast ? query(dbRef, orderByChild('rating'), startAfter(last.rating, last.id), endAt(4.4), limitToFirst(PER_PAGE))
          : query(dbRef, orderByChild('rating'), endAt(4.4), limitToFirst(PER_PAGE));
        break
      case 'show all':
        q = hasLast ? query(dbRef, orderByKey(), startAfter(last.id ?? ''), limitToFirst(PER_PAGE))
          : query(dbRef, orderByKey(), limitToFirst(PER_PAGE));
        break
      default:
        q = hasLast ? query(dbRef, orderByChild('name'), startAfter(last.name, last.id), limitToFirst(PER_PAGE))
          : query(dbRef, orderByChild('name'), limitToFirst(PER_PAGE));
    }

    const snapshot = await get(q);
    if (!snapshot.exists()) {
      toast.error("Data not found");
      return []
    };

    const items: Psychologist[] = [];

    snapshot.forEach((child) => { items.push({ id: child.key, ...child.val() } as Psychologist); });

    if (filter === 'z to a') items.reverse();

    return items;
    
    } catch (error) {
      toast.error("Something went wrong")
      return []
    };
};

export async function registerUser(email: string, password: string, name: string) {

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);

    await updateProfile(userCredential.user, {
      displayName: name,
    });

    return userCredential.user;
  } catch (error) {
    toast.error("Something went wrong, please try again")
    throw error;
  }
}

export async function loginUser(email: string, password: string) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error) {
    toast.error("Invalid email or password, please try again");
    throw error;
  }
}

export async function logoutUser() {
  try {
    await signOut(auth);
  } catch (error) {
    toast.error("Something went wrong, please try again");
    throw error;
  }
}

export async function getFavoriteIndexes(userId: string): Promise<string[]> {
  try {
    const favRef = ref(db, `users/${userId}/favorites`);
    const snapshot = await get(favRef);
    if (!snapshot.exists()) return [];
    const val = snapshot.val();
    return Array.isArray(val) ? val : Object.values(val);
  } catch (error) {
    toast.error("Failed to load favorites");
    return [];
  }
}

export async function toggleFavoriteIndex(userId: string, index: string): Promise<string[]> {
  try {
    const current = await getFavoriteIndexes(userId);
    const exists = current.includes(index);
    const updated = exists
      ? current.filter((item) => item !== index)
      : [...current, index];

    await set(ref(db, `users/${userId}/favorites`), updated);
    return updated;
  } catch (error) {
    toast.error("Something went wrong, please try again");
    throw error;
  }
}

export async function getFavoritePsychologists(
  indexes: string[],
  PER_PAGE: number,
  filter: string | null,
  page: number = 1
): Promise<{ items: Psychologist[]; hasMore: boolean }> {
  try {
    if (indexes.length === 0) {
      return { items: [], hasMore: false };
    }

    const dbRef = ref(db, "psychologists");
    const snapshots = await Promise.all(
      indexes.map((idx) => get(child(dbRef, idx)))
    );

    let items: Psychologist[] = [];
    snapshots.forEach((snap) => {
      if (snap.exists()) {
        items.push({ id: snap.key, ...snap.val() } as Psychologist);
      }
    });

    switch (filter) {
      case "z to a":
        items.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "less than 10":
        items = items
          .filter((p) => p.price_per_hour <= 10)
          .sort((a, b) => a.price_per_hour - b.price_per_hour);
        break;
      case "greater than 10":
        items = items
          .filter((p) => p.price_per_hour >= 10)
          .sort((a, b) => a.price_per_hour - b.price_per_hour);
        break;
      case "popular":
        items = items
          .filter((p) => p.rating >= 4.5)
          .sort((a, b) => a.rating - b.rating);
        break;
      case "not popular":
        items = items
          .filter((p) => p.rating <= 4.4)
          .sort((a, b) => a.rating - b.rating);
        break;
      case "show all":
        break;
      default: 
        items.sort((a, b) => a.name.localeCompare(b.name));
    }

    const paginated = items.slice(0, page * PER_PAGE);
    const hasMore = paginated.length < items.length;

    return { items: paginated, hasMore };
  } catch (error) {
    toast.error("Something went wrong");
    return { items: [], hasMore: false };
  }
}