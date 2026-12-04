'use client'

import Filters from "@/components/Filters/Filters";
import PsychologistList from "@/components/PsychologistList/PsychologistList";
import LoadMore from "@/components/LoadMore/LoadMore";
import { useEffect, useState } from "react";
import { getPsychologists } from "@/lib/api/api";
import type { Psychologist } from "@/types/psychologist";

export default function Psychologists() {
  const [psychologists, setPsychologists] = useState<Psychologist[]>([]);

  useEffect(() => {
    getPsychologists().then((data) => {
      setPsychologists(data);
    });
  }, []);

  return (
    <>
      <section className="mx-auto py-16 w-full max-w-[1184px]">
        <Filters />
        <PsychologistList psychologists={psychologists} />
        <LoadMore />
      </section>
    </>
  );
}