'use client'

import Filters from "@/components/Filters/Filters";
import PsychologistList from "@/components/PsychologistList/PsychologistList";
import LoadMore from "@/components/LoadMore/LoadMore";
import { useEffect, useState } from "react";
import { getPsychologists } from "@/lib/api/api";
import type { Psychologist } from "@/types/psychologist";

export default function Psychologists() {
  const [psychologists, setPsychologists] = useState<Psychologist[]>([]);
  const [filter, setFilter] = useState<string | null>('a to z');
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const PER_PAGE = 3;

  useEffect(() => {
    let ignore = false;

    getPsychologists(PER_PAGE, filter, null).then((data) => {
      if (!ignore) {
        setPsychologists(data);
        setHasMore(data.length === PER_PAGE);
      }
    });

    return () => { ignore = true; };
  }, [filter]);

  const handleIsLoading = () => {
    setIsLoading(true);
  };

  const handleLoadMore = async () => {
    setIsLoading(true);

    const lastPsy = psychologists[psychologists.length - 1] || null;
    const data = await getPsychologists(PER_PAGE, filter, lastPsy);

    setPsychologists((p) => [...p, ...data]);
    setHasMore(data.length === PER_PAGE);
    setIsLoading(false);
  };

  return (
    <>
      <section className="mx-auto py-16 w-full max-w-[1184px]">
        <Filters setFilter={setFilter} />
        {psychologists.length === 0 ? <p className="my-6 text-center font-medium text-lg/[1.33] tracking-tight">Loading...</p> : <PsychologistList psychologists={psychologists} />}
        {hasMore && <LoadMore onLoadMore={handleLoadMore} isLoading={isLoading} />}
      </section>
    </>
  );
}