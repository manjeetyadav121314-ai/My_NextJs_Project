import React from "react";
import { cn } from "@/lib/utils";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";

const musicSchoolTestimonials = [
  {
    quote:
      "Joining the music school transformed my understanding of music and helped me discover my own sound.",
    name: "Alex Johnson",
    title: "Guitar Student",
  },
  {
    quote:
      "The community and support at this school are unmatched. I've grown as both a musician and performer.",
    name: "Samantha Lee",
    title: "Piano Student",
  },
  {
    quote:
      "The instructors are incredibly talented and always willing to help students improve.",
    name: "David Kim",
    title: "Violin Student",
  },
  {
    quote:
      "The lessons are structured perfectly for beginners and advanced students alike.",
    name: "Emily Brown",
    title: "Vocal Student",
  },
  {
    quote:
      "I gained confidence in performing live thanks to the practical training sessions.",
    name: "Michael Wilson",
    title: "Drum Student",
  },
  {
    quote:
      "The curriculum is comprehensive and covers both theory and practical skills.",
    name: "Sophia Martinez",
    title: "Keyboard Student",
  },
  {
    quote:
      "The faculty genuinely care about every student's progress and success.",
    name: "James Anderson",
    title: "Music Production Student",
  },
];

const TestimonialCard = () => {
  return (
    <div
      className="h-[40rem]  flex flex-col 
      items-center
      justify-center relative overflow-hidden w-full"
    >
      <div
        className={cn(
          "absolute inset-0",
          "[background-size:30px_30px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_0.5px,transparent_0.5px),linear-gradient(to_bottom,#e4e4e7_0.5px,transparent_0.5px)]",
          "dark:[background-image:linear-gradient(to_right,#262626_0.5px,transparent_0.5px),linear-gradient(to_bottom,#262626_0.5px,transparent_0.5px)]",
        )}
      >
        <h2 className="text-3xl font-bold text-center mb-15 mt-30 z-10">Hear our Harmony: Voices of success</h2>
        <div className=" w-full overflow-hidden px-4 sm:px-6 lg:px-8 flex justify-center">
          <div>
            <InfiniteMovingCards 
              items={musicSchoolTestimonials}
              direction="right"
              speed="slow"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
