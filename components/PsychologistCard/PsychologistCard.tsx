'use client'

import { Psychologist } from "@/types/psychologist";
import Image from "next/image";
import { FaRegHeart, FaHeart, FaStar } from "react-icons/fa6";
import { useAuth } from "../AuthProvider/AuthProvider";
import { useState } from "react";
import toast from "react-hot-toast";
import AppointmentForm from "../AppointmentForm/AppointmentForm";

interface PsychologistCardProps {
  psychologist: Psychologist;
};

export default function PsychologistCard({ psychologist }: PsychologistCardProps) {
  const [expanded, setExpanded] = useState(false);

  const { user, favoriteIds, toggleFavorite } = useAuth();
  const psyId = String(psychologist.id);
  const isFavorite = Boolean(user && favoriteIds.includes(psyId));

  const handleFavoriteClick = async () => {
    if (!user) {
      toast.error("Please log in to add psychologists to favorites");
      return;
    }
    await toggleFavorite(psyId);
  };

  return (
    <>
      <li className="flex gap-6 p-6 mx-auto w-full max-w-[1184px] bg-bg-primary rounded-3xl">
        <div className="relative flex justify-center items-center min-w-30 min-h-30 max-w-30 max-h-30 border-2 border-green-light rounded-[30px]">
          <Image src={psychologist.avatar_url} alt={psychologist.name} width={96} height={96} className="rounded-[15px]"></Image>
          <span className="absolute top-[7px] right-[14px] w-[14px] h-[14px] bg-green-accent border-3 border-bg-primary rounded-full"></span>
        </div>
        <div className="w-full">
          <div className="flex justify-between mb-5">
            <div>
              <p className="mb-1 text-second leading-[1.5] font-medium">Psychologist</p>
              <h2 className="text-2xl font-medium">{psychologist.name}</h2>
            </div>
            <div className="flex items-center max-h-[24px]">
              <p className="flex gap-2 items-center pr-4 max-h-[16px] border-r-2 border-border leading-[1.5] font-medium fill-yellow"><FaStar fill="current" size={16} />Rating: {psychologist.rating}</p>
              <p className="flex gap-1 ml-4 leading-[1.5] font-medium">Price / 1 hour: <span className="text-green-accent">{psychologist.price_per_hour}$</span></p>
              <button type="button" onClick={handleFavoriteClick} aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"} className="ml-7 w-[26px] h-[26px] cursor-pointer focus:outline-none transition-transform duration-200">{
                isFavorite ?
                  <FaHeart size={26} className="fill-button text-button" /> :
                  <FaRegHeart size={26} className="fill-main hover:fill-button transition-colors duration-250" />
              }</button>
            </div>
          </div>

          <ul className="flex gap-x-1 gap-y-2 flex-wrap mb-6">
            <li className="inline-block py-2 px-4 h-10 font-medium leading-[1.5] text-second bg-bg-secondary rounded-3xl">Experience: <span className="text-main">{psychologist.experience}</span></li>
            <li className="inline-block py-2 px-4 h-10 font-medium leading-[1.5] text-second bg-bg-secondary rounded-3xl">License: <span className="text-main">{psychologist.license}</span></li>
            <li className="inline-block py-2 px-4 h-10 font-medium leading-[1.5] text-second bg-bg-secondary rounded-3xl">Specialization: <span className="text-main">{psychologist.specialization}</span></li>
            <li className="inline-block py-2 px-4 h-10 font-medium leading-[1.5] text-second bg-bg-secondary rounded-3xl">Initial_consultation: <span className="text-main">{psychologist.initial_consultation}</span></li>
          </ul>
          <p className="leading-[1.25] text-text">
            {psychologist.about}
          </p>
          {!expanded && <button type="button" onClick={() => setExpanded(true)} className="mt-[14px] font-medium leading-[1.5] underline underline-offset-2 focus:outline-none cursor-pointer">Read more</button>}

          <div className={`grid transition-[grid-template-rows] duration-250 ease-out ${
            expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}>
            <div className="overflow-hidden">
              <ul className="flex flex-col gap-[25px] mt-12">
                {psychologist.reviews.slice(0, 2).map(
                  (review) => <li key={review.reviewer}>
                  <div className="flex gap-3 items-center mb-4">
                    <span className="flex justify-center items-center w-11 h-11 font-medium text-xl text-button bg-green-light rounded-full">{review.reviewer.trim().charAt(0).toUpperCase()}</span>
                    <div>
                      <h3 className="mb-1 font-medium leading-[1.25]">{review.reviewer}</h3>
                      <p className="flex gap-2 font-medium text-sm/[1.29] fill-yellow"><FaStar fill="current" size={16}/>{review.rating}</p>
                    </div>
                  </div>

                  <p className="leading-[1.25] text-text">{review.comment}</p>
                </li>
                )}
              </ul>

              <AppointmentForm psychologist={psychologist}/>
            </div>
          </div>
        </div>
      </li>
    </>
  );
}