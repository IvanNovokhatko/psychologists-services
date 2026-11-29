import PsychologistCard from "../PsychologistCard/PsychologistCard";

export default function PsychologistList() {
  return (
    <>
      <ul className="flex flex-col gap-8 mb-16">
        <PsychologistCard />
        <PsychologistCard />
        <PsychologistCard />
      </ul>
    </>
  );
}