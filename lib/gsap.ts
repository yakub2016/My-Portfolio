import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register plugins once for every module that imports from here.
gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
