import { useGSAP } from "@gsap/react";
import React, { useRef } from "react";
import gsap from "gsap";
import { useMediaQuery } from "react-responsive";
const About = () => {
  const videoRef = useRef();
   const isMobile = useMediaQuery({maxWidth:767})
  useGSAP(()=>{
    const startValue = isMobile ?'top top':'top 20%'
      const endValue = isMobile ? '120% top':'top 20%'

     let tl = gsap.timeline({
        scrollTrigger:{
            trigger:'video',
            start:startValue,
            end:"+=200",
            scrub:true,
            pin:true,
        }
      })
      videoRef.current.onloadedmetadata = ()=>{
        tl.to(videoRef.current,{
            currentTime:videoRef.current.duration
        })
      }
  },[])
  return (
    <div id="about">
      {/* <div className="bubbles"></div> */}
      <img src="/images/t-leaf.png" className="r-leaf" alt="Citrus image" />
      <div className="video w-screen h-full md:w-full absolute top-0  flex-center inset-0">
        <video
        className="w-full h-full  object-cover object-center"
          ref={videoRef}
          src="/videos/output.mp4"
          preload="auto"
          muted
          playsInline
        />
      </div>
      <div className="backdrop">
        sdf
      </div>
    </div>
  );
};

export default About;
