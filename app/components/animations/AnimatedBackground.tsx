"use client"
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function AnimatedBackground() {
  const boxOneRef = useRef<HTMLDivElement>(null);
  const boxTwoRef = useRef<HTMLDivElement>(null);

  gsap.registerPlugin(useGSAP); // register the hook to avoid React version discrepancies 

const container = useRef<HTMLDivElement>(null);

  // Initialize hardware acceleration on mount
  useEffect(() => {
    if (boxOneRef.current && boxTwoRef.current) {
      gsap.set([boxOneRef.current, boxTwoRef.current], {
        force3D: true,
        transformOrigin: "center center",
      });
    }
  }, []);

  useGSAP(() => {
    // Create a timeline for complex movement in all directions
    const tl = gsap.timeline({ repeat: -1 });
    
    tl.to(boxOneRef.current, {
      x: 300,
      y: 200,
      scale: 1.5,
      duration: 3,
      ease: "power2.inOut",
      force3D: true,
    })
    .to(boxOneRef.current, {
      x: -200,
      y: 400,
      scale: 0.5,
      duration: 3,
      ease: "power2.inOut",
      force3D: true,
    })
    .to(boxOneRef.current, {
      x: 100,
      y: -100,
      scale: 2,
      duration: 3,
      ease: "power2.inOut",
      force3D: true,
    })
    .to(boxOneRef.current, {
      x: 0,
      y: 0,
      scale: 1,
      duration: 3,
      ease: "power2.inOut",
      force3D: true,
    });
  }, {scope: container});

   useGSAP(() => {
    // Create a different movement pattern for the second box
    const tl2 = gsap.timeline({ repeat: -1, delay: 1 });
    
    tl2.to(boxTwoRef.current, {
      x: -250,
      y: -300,
      scale: 0.8,
      duration: 4,
      ease: "power2.inOut",
      force3D: true,
    })
    .to(boxTwoRef.current, {
      x: 150,
      y: -150,
      scale: 1.8,
      duration: 4,
      ease: "power2.inOut",
      force3D: true,
    })
    .to(boxTwoRef.current, {
      x: -100,
      y: 200,
      scale: 0.6,
      duration: 4,
      ease: "power2.inOut",
      force3D: true,
    })
    .to(boxTwoRef.current, {
      x: 0,
      y: 0,
      scale: 1,
      duration: 4,
      ease: "power2.inOut",
      force3D: true,
    });
  }, {scope: container});

  return (
    <div ref={container} className="absolute inset-0 overflow-hidden">
    <div ref={boxOneRef} className="absolute top-20 left-20 w-[100px] h-[100px] bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-3xl will-change-transform gpu-accelerated"></div>
    <div ref={boxTwoRef} className="absolute bottom-0 right-0 w-[100px] h-[100px] bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-3xl will-change-transform gpu-accelerated"></div>
  </div>
  );
}