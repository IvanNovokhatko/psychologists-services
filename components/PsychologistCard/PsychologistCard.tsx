import Image from "next/image";
import { FaRegHeart } from "react-icons/fa6";
import { FaStar } from "react-icons/fa6";

export default function PsychologistCard() {
  return (
    <>
      <li className="flex gap-6 p-6 mx-auto w-full max-w-[1184px] bg-bg-primary rounded-3xl">
        <div className="relative flex justify-center items-center min-w-30 min-h-30 max-w-30 max-h-30 border-2 border-green-light rounded-[30px]">
          <Image src="https://ftp.goit.study/img/avatars/23.jpg" alt="Dr. Sarah Davis" width={96} height={96} className="rounded-[15px]"></Image>
          <span className="absolute top-[9px] right-[14px] w-[14px] h-[14px] bg-green-accent border-3 border-bg-primary rounded-full"></span>
        </div>
        <div className="w-full">
          <div className="flex justify-between mb-5">
            <div>
              <p className="mb-1 text-second leading-[1.5] font-medium">Psychologist</p>
              <h2 className="text-2xl font-medium">Dr. Sarah Davis</h2>
            </div>
            <div className="flex items-center max-h-[24px]">
              <p className="flex gap-2 items-center pr-4 max-h-[16px] border-r-2 border-border leading-[1.5] font-medium fill-yellow"><FaStar fill="current" size={16}/>Rating: 4.75</p>
              <p className="flex ml-4 leading-[1.5] font-medium">Price / 1 hour: <span className="text-green-accent">120$</span></p>
              <button type="button" className="ml-7 w-[26px] h-[26px] hover:fill-button focus:fill-button focus:outline-none transmition-fill duration-250 ease-in-out"><FaRegHeart size={26} fill="current" /></button>
            </div>
          </div>

          <ul className="flex gap-x-1 gap-y-2 flex-wrap mb-6">
            <li className="inline-block py-2 px-4 h-10 font-medium leading-[1.5] text-second bg-bg-secondary rounded-3xl">Experience: <span className="text-main">12 years</span></li>
            <li className="inline-block py-2 px-4 h-10 font-medium leading-[1.5] text-second bg-bg-secondary rounded-3xl">License: <span className="text-main">Licensed Psychologist (License #67890)</span></li>
            <li className="inline-block py-2 px-4 h-10 font-medium leading-[1.5] text-second bg-bg-secondary rounded-3xl">Specialization: <span className="text-main">Depression and Mood Disorders</span></li>
            <li className="inline-block py-2 px-4 h-10 font-medium leading-[1.5] text-second bg-bg-secondary rounded-3xl">Initial_consultation: <span className="text-main">Free 45-minute initial consultation</span></li>
          </ul>
          <p className="leading-[1.25] text-text">
            Dr. Sarah Davis is a highly experienced and licensed psychologist specializing in Depression and Mood Disorders. With 12 years of practice, she has helped numerous individuals overcome their depression and regain control of their lives. Dr. Davis is known for her empathetic and understanding approach to therapy, making her clients feel comfortable and supported throughout their journey to better mental health.
          </p>
          <button type="button" className="mt-[14px] font-medium leading-[1.5] underline underline-offset-2 hover:scale-98 focus:scale-98 focus:outline-none transmition-transform duration-250 ease-in-out cursor-pointer">Read more</button>

          <div className="hidden">
            <ul className="flex flex-col gap-[25px] mt-12">
              <li>
                <div className="flex gap-3 items-center mb-4">
                  <span className="flex justify-center items-center w-11 h-11 font-medium text-xl text-button bg-green-light rounded-full">M</span>
                  <div>
                    <h3 className="mb-1 font-medium leading-[1.25]">Michael Brown</h3>
                    <p className="flex gap-2 font-medium text-sm/[1.29] fill-yellow"><FaStar fill="current" size={16}/>4.5</p>
                  </div>
                </div>

                <p className="leading-[1.25] text-text">Dr. Davis has been a great help in managing my depression. Her insights have been valuable.</p>
              </li>

              <li>
                <div className="flex gap-3 items-center mb-4">
                  <span className="flex justify-center items-center w-11 h-11 font-medium text-xl text-button bg-green-light rounded-full">M</span>
                  <div>
                    <h3 className="mb-1 font-medium leading-[1.25]">Michael Brown</h3>
                    <p className="flex gap-2 font-medium text-sm/[1.29] fill-yellow"><FaStar fill="current" size={16}/>4.5</p>
                  </div>
                </div>

                <p className="leading-[1.25] text-text">Dr. Davis has been a great help in managing my depression. Her insights have been valuable.</p>
              </li>
            </ul>

            <button type="button" className="mt-10 py-[14px] px-8 w-full max-w-[227px] h-12 leading-[1.25] tracking-tight text-bg-primary bg-button hover:bg-button-hover focus:bg-button-hover focus:outline-none transmition-background duration-250 ease-in-out rounded-[30px]">Make an appointment</button>
          </div>
        </div>
      </li>
    </>
  );
}