"use client"

import Link from "next/link"
import { Navbar } from "./navbar"
import { ContainerScroll } from "./container-scroll-animation"

export function HeroSection() {
  return (
    <section className="flex flex-col overflow-hidden pt-10">
{/*     <section className="relative w-full h-screen flex flex-col items-center justify-end overflow-hidden bg-linear-to-br from-slate-700 to-slate-900">*/}      {/* Placeholder for background image */}
      {/* <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-[url('/modern-web-design-background.jpg')] bg-cover bg-center" />
      </div> */}

      {/* Background video */}
      {/* <video
        className="absolute inset-0 w-full h-full object-cover z-0 object-[center_99%]"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/capiVideo.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video> */}

      <ContainerScroll
        titleComponent={
          <>
            <h1 className="text-4xl font-semibold text-black dark:text-white">
              Soluciones digitales <br />
              <span className="text-4xl md:text-[12rem] font-bold mt-1 leading-none">
                CapiWebs
              </span>
            </h1>
          </>
        }
      >
        <video
          className="mx-auto rounded-2xl w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/capiVideo.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </ContainerScroll>

      {/* Gradient overlay */}
{/*       <div className="absolute inset-0 z-1 bg-linear-to-b from-transparent via-transparent to-black/40" />
 */}
      {/* <Navbar />

      <div className="relative z-5 flex flex-col items-center justify-center mb-20 px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 text-balance">CapiWebs</h1>
        <Link
          href="#packages"
          className="inline-block px-8 py-3 rounded-lg bg-accent text-accent-foreground font-semibold hover:opacity-90 transition-opacity duration-200"
        >
          Build your website
        </Link>
      </div> */}
    </section>
  )
}
