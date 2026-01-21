import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import React, { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";

const Contact = () => {
  const Links = [
    { name: "FB", link: "https://www.facebook.com" },
    { name: "IN", link: "https://www.linkedin.com" },
    { name: "IG", link: "https://www.instagram.com" },
  ];

gsap.registerPlugin(ScrollTrigger);

  

  const marqueeRef = useRef(null);


    useEffect(() => {
    const el = marqueeRef.current;
    console.log(el);
    

    ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        if (self.direction === -1) {
          gsap.to(el, {
            rotate: -6,
            duration: 0.6,
            ease: "power3.out",
          });
        } else {
          gsap.to(el, {
            rotate: 6,
            duration: 0.6,
            ease: "power3.out",
          });
        }
      },
    });

    return () => ScrollTrigger.killAll();
  }, []);


  return (
    <>
      <section className="relative bg-black text-white font-sans min-h-screen">
        <div className="flex items-center justify-center min-h-screen px-6 text-center">
          <h1 className="uppercase leading-none tracking-tight text-[12vw] sm:text-[10vw] lg:text-[8vw]">
            To Talk
            <br />
            About Your
            <br />
            Project
          </h1>
        </div>

        <div className="absolute left-6 bottom-32 text-xs leading-relaxed max-w-[160px]">
          Onscreen or in an office.
          <br />
          Here. There.
          <br />
          Anywhere.
        </div>

        <div className="absolute right-6 bottom-32 text-xs text-right leading-relaxed">
          525 Av. Lorem O – Suite 400
          <br />
          Ipsum City, XX 00000 →
        </div>

        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 text-center">
          <p className="text-xs mb-2 tracking-wide">FOLLOW US</p>
          <div className="flex gap-3">
            {Links.map((item) => (
              <NavLink
                key={item.name}
                to={item.link}
                className="border border-white px-5 py-2 rounded-full text-sm"
              >
                {item.name}
              </NavLink>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-black py-24">
        <div ref={marqueeRef} className="marquee-wrapper">
          <div className="marquee-track">
            <span>Example@47.COM ♥ HELLO</span>
            <span>Example@47.COM ♥ HELLO</span>
            <span>Example@47.COM ♥ HELLO</span>
            <span>Example@47.COM ♥ HELLO</span>
          </div>
        </div>
      </section>
        <section className="relative bg-black text-white font-sans min-h-screen">
        <div className="flex items-center justify-center min-h-screen px-6 text-center">
          <h1 className="uppercase leading-none tracking-tight text-[12vw] sm:text-[10vw] lg:text-[8vw]">
            To Talk
            <br />
            About Your
            <br />
            Project
          </h1>
        </div>

        <div className="absolute left-6 bottom-32 text-xs leading-relaxed max-w-[160px]">
          Onscreen or in an office.
          <br />
          Here. There.
          <br />
          Anywhere.
        </div>

        <div className="absolute right-6 bottom-32 text-xs text-right leading-relaxed">
          525 Av. Lorem O – Suite 400
          <br />
          Ipsum City, XX 00000 →
        </div>

        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 text-center">
          <p className="text-xs mb-2 tracking-wide">FOLLOW US</p>
          <div className="flex gap-3">
            {Links.map((item) => (
              <NavLink
                key={item.name}
                to={item.link}
                className="border border-white px-5 py-2 rounded-full text-sm"
              >
                {item.name}
              </NavLink>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
