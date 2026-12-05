'use client'

import Filters from "@/components/Filters/Filters";
import PsychologistList from "@/components/PsychologistList/PsychologistList";
import LoadMore from "@/components/LoadMore/LoadMore";
import { useEffect, useState } from "react";
import { getPsychologists } from "@/lib/api/api";
import type { Psychologist } from "@/types/psychologist";

export default function Psychologists() {
  const [psychologists, setPsychologists] = useState<Psychologist[]>([]);
  const [lastkey, setLastkey] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  const PER_PAGE = 3;

  useEffect(() => {
    let ignore = false;

    getPsychologists(PER_PAGE, 0).then((data) => {
      if (!ignore) {
        setPsychologists(data);
        setHasMore(data.length === PER_PAGE);
      }
    });

    return () => {
      ignore = true;
    };
  }, []);

  const handleLoadMore = async () => {
    const nextKey = lastkey + PER_PAGE;
    const data = await getPsychologists(PER_PAGE, nextKey);

    setPsychologists((p) => [...p, ...data]);
    setLastkey(nextKey);
    setHasMore(data.length === PER_PAGE);
  };

  return (
    <>
      <section className="mx-auto py-16 w-full max-w-[1184px]">
        <Filters />
        <PsychologistList psychologists={psychologists} />
        {hasMore && <LoadMore onLoadMore={handleLoadMore} />}
      </section>
    </>
  );
}