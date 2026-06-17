import FeaturedCourses from '@/components/FeaturedCourses'
import HeroSection from '@/components/HeroSection'
import HIghlightSection from '@/components/HIghlightSection'
import TestimonialCard from '@/components/TestimonialCard'
import Navber from "@/components/Navber"
import React from 'react'

const page = () => {
  return (
    <main className='min-h-screen bg-black/[0.96] antialiased bg-graid-white/[0.02]'>
      <Navber/>
      <HeroSection></HeroSection>
      <FeaturedCourses></FeaturedCourses>
      <TestimonialCard></TestimonialCard>
      <HIghlightSection></HIghlightSection>
    </main>
  )
}

export default page
