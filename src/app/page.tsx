import React from 'react'
import Image from 'next/image'
const page = () => {
  return (
    <div>

       <figure className="relative min-h-screen w-full bg-[url('/04.png')] bg-cover bg-center bg-no-repeat flex items-center justify-center">
    <Image className="w-64 h-64 rounded-full mx-auto" src="/riff.jpeg" alt="" width="384" height="512"/>
    <div className="pt-6 text-center space-y-4">
      <blockquote>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          Automation Expert
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-200 leading-relaxed">
          Design, develop, and implement automation solutions, Analyze workflows, optimize existing automation workflows and chatbots.
        </p>
      </blockquote>
      <figcaption className="font-bold">
        <div className="text-sky-500">
          Riffat Ismail
        </div>
        <div className="text-slate-200">
          Staff Engineer, PAIB
        </div>
      </figcaption>
    </div>
  </figure></div>
  )
}

export default page