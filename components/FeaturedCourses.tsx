"use client";
import React from "react";
import coursesData from "@/data/mosic_courses.json";
import Link from "next/link";
import { p } from "motion/react-client";
import { BackgroundGradient } from "./ui/backgroung-gradient";

interface Course {
  id: number;
  title: string;
  slug: string;
  description: string;
  price: number;
  instructor: string;
  isFeatured: boolean;
}

const FeaturedCourses = () => {
  const featuredCourses = coursesData.courses.filter(
    (course: Course) => course.isFeatured,
  );

  return (
    <div className="py-12 bg-gray-900">
      <div className="text-center">
        <h1 className="py-1 text-[0.75rem] text-green-400 ">
          FEATURED COURSES
        </h1>
        <p className="text-4xl font-bold ">Learn is the best</p>
      </div>
      <div className="mt-10">
        <div
          className="grid grid-cols-1 sm:grid-cols-2
        lg:grid-cols-3 gap-8 justify-center"
        >
          {featuredCourses.map((course: Course) => (
            <div key={course.id} className="flex justify-center">
              <BackgroundGradient
                className="flex flex-col rounded-[22px] 
                bg-black dark:bg-zinc-900 overflow-hidden h-full max-w-sm"
              >
                <div className="p-4 sm:p-6 flex flex-col items-center text-center flex-grow">
                  <p className="text-lg sm:text-xl  mt-4 mb-2 text-neutral-300 dark:text-neutral-200">
                    {course.title}
                  </p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {course.description}
                  </p>
                </div>
              </BackgroundGradient>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-20 text-center">
        <Link
          href={"/courses"}
          className="px-4 py-2 rounded border text-neutral-700 
        bg-white hover:bg-gyar-100 transition duration-200"
        >
          View All courses
        </Link>
      </div>
    </div>
  );
};

export default FeaturedCourses;
