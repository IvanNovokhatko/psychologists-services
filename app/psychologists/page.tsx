import Filters from "@/components/Filters/Filters";
import PsychologistList from "@/components/PsychologistList/PsychologistList";
import LoadMore from "@/components/LoadMore/LoadMore";

export default function Psychologists() {
  return (
    <>
      <section>
        <Filters />
        <PsychologistList />
        <LoadMore />
      </section>
    </>
  );
}