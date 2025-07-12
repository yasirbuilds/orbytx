"use client"
import React from 'react';
import ChipsSequence from '../animations/ChipsSequence';


const JourneySection = () => {
  return (
    <section className="bg-[#18003D] text-white py-16 relative" id="journey">
      <h2 className="uppercase md:text-6xl text-4xl text-center leading-[1.3] mb-16">
        <span className="mont-reg">
          Start your journey.
          <br />
          Create the
        </span>
        <br />
        <span className="bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] bg-clip-text text-transparent">
          extraordinary.
        </span>
      </h2>

      <div className=" relative flex justify-between md:justify-center items-center px-4 text-xs md:text-lg md:gap-32 gap-10 md:-mb-8">
        <div className="absolute translate-y-2/3 blur-3xl rounded-full w-[400px] h-[400px] opacity-50 bg-gradient-to-r from-[#7A00FF] to-[#7A00FF] z-0" />

        <p className="relative flex flex-col justify-center  text-right md:w-3/12">
          Producing visual systems and branded content for high-stakes launches.
          <svg className="absolute md:translate-y-[80px] translate-y-[60px] md:translate-x-[-200px] translate-x-[-100px]  top-0 right-0" width="13" height="120" viewBox="0 0 13 181" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7.00012 0.0751953V179.075" stroke="white" strokeOpacity="0.2" strokeWidth="0.5" />
            <circle cx="6.82843" cy="174.41" r="4.36396" transform="rotate(-45 6.82843 174.41)" fill="white" />
          </svg>
        </p>
        <p className="relative flex flex-col justify-center  md:w-3/12">
          Launching a new product with complete design, development and
          go-to-market.
          <svg className="absolute md:translate-y-[100px] translate-y-[60px] md:translate-x-[-250px] translate-x-[-100px]  top-0 right-0" width="13" height="150" viewBox="0 0 13 181" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7.00012 0.0751953V179.075" stroke="white" strokeOpacity="0.2" strokeWidth="0.5" />
            <circle cx="6.82843" cy="174.41" r="4.36396" transform="rotate(-45 6.82843 174.41)" fill="white" />
          </svg>

        </p>
      </div>
      <div className="flex relative justify-center items-center py-16">
        <ChipsSequence
          width={600}
          height={600}
          className="rounded-lg aspect-square object-cover"
          start="top 80%" 
          end="bottom 20%" 
          scrub={1} 
        />
      </div>
      <div className="relative text-xs md:text-lg text-center w-5/12 mx-auto">
             <svg className="absolute translate-y-[-130px] md:translate-x-[-350px] translate-x-[-100px]  top-0 right-0" width="13" height="120" viewBox="0 0 13 181" fill="none" xmlns="http://www.w3.org/2000/svg">
       <circle cx="6.82843" cy="6.41" r="4.36396" transform="rotate(-45 6.82843 6.41)" fill="white" />
             <path d="M7.00012 0.0751953V179.075" stroke="white" strokeOpacity="0.2" strokeWidth="0.5" />
           </svg>
        <p>Developing internal tools, AI products or Web3 integrations.</p>
      </div>
    </section>
  );
};

export default JourneySection;
