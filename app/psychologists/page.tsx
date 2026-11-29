import Filters from "@/components/Filters/Filters";
import PsychologistList from "@/components/PsychologistList/PsychologistList";
import LoadMore from "@/components/LoadMore/LoadMore";

export default function Psychologists() {
  return (
    <>
      <section className="mx-auto py-16 w-full max-w-[1184px]">
        <Filters />
        <PsychologistList />
        <LoadMore />
      </section>
    </>
  );
}