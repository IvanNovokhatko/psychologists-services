'use client';

import Filters from "@/components/Filters/Filters";
import PsychologistList from "@/components/PsychologistList/PsychologistList";
import LoadMore from "@/components/LoadMore/LoadMore";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider/AuthProvider";
import { getFavoritePsychologists } from "@/lib/api/api";
import type { Psychologist } from "@/types/psychologist";

export default function Favorites() {
  const pathname = usePathname();
  return <FavoritesContent key={pathname} />;
}

function FavoritesContent() {
  const { user, loading: authLoading, favoriteIds } = useAuth();
  const router = useRouter();

  const [psychologists, setPsychologists] = useState<Psychologist[]>([]);
  const [filter, setFilter] = useState<string | null>("a to z");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const PER_PAGE = 3;

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/");
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    if (authLoading || !user) return;
    let ignore = false;

    getFavoritePsychologists(favoriteIds, PER_PAGE, filter, page).then((res) => {
      if (!ignore) {
        setPsychologists(res.items);
        setHasMore(res.hasMore);
        setIsLoading(false);
      }
    });

    return () => {
      ignore = true;
    };
  }, [authLoading, user, favoriteIds, filter, page]);

  const handleFilterChange: React.Dispatch<React.SetStateAction<string | null>> = (value) => {
    setIsLoading(true);
    setPage(1);
    setFilter(value);
  };

  const handleLoadMore = () => {
    setIsLoading(true);
    setPage((prev) => prev + 1);
  };

  if (authLoading || !user) {
    return (
      <p className="my-16 text-center font-medium text-lg/[1.33] tracking-tight">
        Loading...
      </p>
    );
  }

  return (
    <section className="mx-auto py-16 w-full max-w-[1184px]">
      <Filters setFilter={handleFilterChange} />

      {isLoading && psychologists.length === 0 ? (
        <p className="my-6 text-center font-medium text-lg/[1.33] tracking-tight">
          Loading...
        </p>
      ) : psychologists.length === 0 ? (
        <p className="my-12 text-center font-medium text-lg/[1.33] tracking-tight text-second">
          {favoriteIds.length === 0
            ? "You haven't added any psychologists to your favorites yet."
            : "No favorite psychologists match the selected filter."}
        </p>
      ) : (
        <PsychologistList psychologists={psychologists} />
      )}

      {hasMore && <LoadMore onLoadMore={handleLoadMore} isLoading={isLoading} />}
    </section>
  );
}
