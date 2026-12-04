import PsychologistCard from "../PsychologistCard/PsychologistCard";
import type { Psychologist } from "@/types/psychologist";

interface PsychologistListProps {
  psychologists: Psychologist[];
}

export default function PsychologistList({ psychologists }: PsychologistListProps) {
  return (
    <>
      <ul className="flex flex-col gap-8 mb-16">
        {psychologists.map(
          (psychologist) => <PsychologistCard key={psychologist.name} psychologist={psychologist} />
        )}
      </ul>
    </>
  );
}