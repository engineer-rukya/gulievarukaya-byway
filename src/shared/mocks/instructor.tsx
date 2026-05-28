import { menImg, womenImg } from "@/assets";

export const mockBecomeInstructor = [
  {
    id: 1,
    title: "Become an instructor",
    textblock:
      "Instructors from around the world teach millions of students on Byway. We provide the tools and skills to teach what you love.",
    img: womenImg,
    imagePosition: "left",
    buttonTitle: "Start your instructor journey",

  },
  {
    id: 2,
    title: "Transform your life through education ",
    textblock:
      "Learners around the world are launching new careers, advancing in their fields, and enriching their lives.",
    img: menImg,
    imagePosition: "right",
    buttonTitle: "Checkout courses",
  },
] as const;
