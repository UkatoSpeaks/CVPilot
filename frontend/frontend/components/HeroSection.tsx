"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Star, CheckCircle, FileText } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative px-8 pt-16 pb-24 max-w-7xl mx-auto flex flex-col items-center text-center">
      
      {/* Headlines */}
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-serif text-5xl md:text-6xl lg:text-7xl leading-tight max-w-4xl text-gray-900"
      >
        Build a Job-Winning<br />
        <span className="relative">Resume in Minutes with AI</span>
      </motion.h1>
      
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mt-6 text-gray-500 max-w-2xl text-lg"
      >
        AI analyzes your experience, skills, and career goals to craft a highly 
        detailed, ATS-friendly resume tailored to your job role.
      </motion.p>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-10"
      >
        <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-full font-medium text-lg flex items-center shadow-lg shadow-amber-500/20 transition-all hover:scale-105">
          <FileText className="mr-2" size={20} /> Build My Resume
        </button>
      </motion.div>

      {/* Hero Image / Graphic Area */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="mt-20 relative w-full max-w-5xl h-[500px] rounded-[2.5rem] bg-[#8B9B7E] overflow-hidden"
      >
        {/* Placeholder for the main image of a person typing */}
        <img 
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2000&auto=format&fit=crop" 
          alt="Person working on laptop" 
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50"
        />

        {/* Floating Element 1: Resume Score */}
        <motion.div 
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="absolute top-24 left-16 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-xl flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-full border-4 border-green-500 flex items-center justify-center font-bold text-sm text-green-600">
            92%
          </div>
          <span className="font-medium text-gray-800">Resume Score</span>
        </motion.div>

        {/* Floating Element 2: AI Coach */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-32 left-24 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-xl flex items-center gap-3"
        >
          <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-500">
            <Brain size={18} />
          </div>
          <span className="font-medium text-gray-800">Ask AI Coach anything...</span>
        </motion.div>

        {/* Floating Element 3: Skills */}
        <motion.div 
          animate={{ y: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 0.5 }}
          className="absolute top-32 right-20 bg-white/90 backdrop-blur-sm p-5 rounded-2xl shadow-xl"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="font-bold text-gray-800">Skills</span>
            <button className="bg-amber-500 text-white text-xs px-3 py-1 rounded-full">+ Add Skill</button>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-sm bg-gray-100 px-3 py-2 rounded-lg text-gray-700">Management Skills</span>
            <span className="text-sm bg-gray-100 px-3 py-2 rounded-lg text-gray-700">Analytical Thinking</span>
            <span className="text-sm bg-gray-100 px-3 py-2 rounded-lg text-gray-700">Leadership</span>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}
