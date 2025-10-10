import { useGSAP } from "@gsap/react";
import React, { useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { useMediaQuery } from "react-responsive";
// import { use } from "react";

const Hero = () => {
  const videoRef = useRef();
  // const titleSplit = SplitText.create('.title',{type:'chars,words'})
  const isMobile = useMediaQuery({ maxWidth: 767 });
  const start = isMobile ? "top 20%" : "top 0%";
  const end = isMobile ? "bottom 80% " : "bottom top";
  // titleSplit.chars.forEach((char) => char.classList.add("text-gradient"));
  useGSAP(() => {
    //animate hero citrus
    gsap.fromTo(
      ".hero-citrus",
      {
        opacity: 0,
        x: 200,
      },
      {
        opacity: 0.4,
        duration: 1,
        x: 0,
        duration: 2.4,
        ease: "power4.out",
      }
    );
    //animate top right leaf
    gsap.fromTo(
      ".palm-left",
      {
        opacity: 0,
        x: 200,
      },
      {
        opacity: 1,
        duration: 1,
        x: 0,
        duration: 2.4,
        ease: "power4.out",
        delay: 1,
      }
    );
    //animate bottom left leaf
    gsap.fromTo(
      ".left-leaf",
      {
        opacity: 0,
        x: -200,
        y:-100

      },
      {
        opacity: 1,
        duration: 1,
        x: 0,
        y:0,
        duration: 2.4,
        ease: "power4.out",
        delay: 1,
      }
    );
    //animate can
    gsap.fromTo(
      ".can",
      {
        rotation: 0,
        x: -300,
        opacity: 0,
      },
      {
        rotation: 30,
        x: 0,
        opacity: 1,
        duration: 2.4,
        ease: "power4.out",
      }
    );
    //animate slices
    gsap.fromTo(
      ".slices",
      {
        opacity: 0,
        y:100
      },
      {
        opacity: 1,
        duration: 1,
        duration: 2.4,
        y:0,
        ease: "power4.out",
        delay: 1,
      }
    );
    //animate title
    let split = SplitText.create(".title", { type: "words" });
    gsap.from(split.words, {
      x: "random(-100, 100)",
      y: "random(-100, 100)",
      stagger: 0.1,
      ease:'power4.out',
      duration:2.4,
      onComplete: () => split.revert(), // <-- restores original innerHTML
    });


// tl.to(".can", {
//   rotation: 0,
//   y: 100,
//   ease: "power4.out",
// });


  });

  return (
    <div className="orange-radial-gradient " id="hero">
      <div className="bubbles"></div>
      <img
        src="/images/hero-citrus.png"
        className="hero-citrus"
        alt="Citrus image"
      />
      <img
        src="/images/palm-leaf.png"
        className="palm-left"
        alt="Citrus image"
      />
      <img
        src="/images/slices.png"
        className="slices"
        alt="orange slices image"
      />
      <img src="/images/left-leaf.png" className="left-leaf" alt="left-leaf" />
      <h1 className="title">
        Namture's <span className="text-orange">Goodness</span> in Every Sip
      </h1>
      <img src="/images/can.png" alt="" className="can" />
    </div>
  );
};

export default Hero;
