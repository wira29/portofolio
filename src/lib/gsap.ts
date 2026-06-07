import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Global GSAP defaults
gsap.defaults({
  duration: 1,
  ease: "power3.out",
});

export { gsap, ScrollTrigger };
