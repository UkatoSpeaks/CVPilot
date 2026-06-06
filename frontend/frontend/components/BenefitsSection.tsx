"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle, Star, Brain, CheckCircle2 } from 'lucide-react';

export default function BenefitsSection() {
  return (
    <section className="py-24 px-8 max-w-7xl mx-auto">
      
      {/* Top Part: AI-Powered Interview Ready Resumes */}
      <div className="flex flex-col lg:flex-row items-center gap-16 mb-32">
        {/* Left Side: Image with floating cards */}
        <div className="w-full lg:w-1/2 relative h-[500px] rounded-[2.5rem] bg-gray-200 overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop" 
            alt="Professional woman" 
            className="w-full h-full object-cover"
          />
          
          {/* Floating Cards */}
          <div className="absolute top-8 right-8 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg">
            <p className="text-xs font-bold text-gray-800">Resume Match Score</p>
            <p className="text-sm text-green-500 font-bold mt-1">+82% improvement</p>
          </div>
          
          <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg w-48">
            <p className="text-xs font-bold text-gray-800 mb-1">Build Time</p>
            <p className="text-xs text-gray-500">Under 5 minutes</p>
          </div>
          
          <div className="absolute bottom-8 right-8 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg">
            <p className="text-xs font-bold text-gray-800 mb-1">Interview Callbacks</p>
            <p className="text-sm text-green-500 font-bold">+45% increase</p>
          </div>
        </div>

        {/* Right Side: Text and Stats */}
        <div className="w-full lg:w-1/2">
          <h2 className="font-serif text-4xl md:text-5xl text-gray-900 mb-6">
            AI-Powered Interview<br />Ready Resumes
          </h2>
          <p className="text-gray-500 text-lg mb-8">
            ResumeAI by job seekers optimizes their resumes with AI, improving visibility, relevance, and recruiter engagement across every application.
          </p>
          
          <button className="flex items-center gap-2 text-amber-500 font-bold hover:text-amber-600 transition-colors mb-12">
            <PlayCircle size={24} /> See How it Works
          </button>
          
          <div className="flex justify-between items-start pt-8 border-t border-gray-200">
            <div>
              <p className="text-3xl font-serif text-gray-900 mb-2">40%</p>
              <p className="text-xs text-gray-500 max-w-[120px]">Higher ATS match rate</p>
            </div>
            <div>
              <p className="text-3xl font-serif text-gray-900 mb-2">32%</p>
              <p className="text-xs text-gray-500 max-w-[120px]">More recruiter engagement</p>
            </div>
            <div>
              <p className="text-3xl font-serif text-gray-900 mb-2">3x</p>
              <p className="text-xs text-gray-500 max-w-[120px]">Faster resume creation</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Part: Why Choose CVPilot */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="font-serif text-4xl md:text-5xl text-gray-900 mb-6">
          Why Choose CVPilot
        </h2>
        <p className="text-gray-500 text-lg mb-8">
          Smart AI, professional templates, and ATS-friendly resumes: everything you need to get hired faster.
        </p>
        <button className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-full font-medium text-sm flex items-center justify-center mx-auto transition-transform hover:scale-105">
          Start My Resume with AI <ArrowRight size={16} className="ml-2" />
        </button>
      </div>

      {/* Big Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 border-t border-gray-200 pt-16">
        <div>
          <h4 className="font-bold text-gray-900 mb-4 border-b border-gray-200 pb-4">Experience Launched</h4>
          <p className="font-serif text-3xl mb-3">Since 2021</p>
          <p className="text-sm text-gray-500">Built with a mission to simplify resume creation using intelligent automation.</p>
        </div>
        <div>
          <h4 className="font-bold text-gray-900 mb-4 border-b border-gray-200 pb-4">AI Resumes Generated</h4>
          <p className="font-serif text-3xl mb-3 text-amber-500">100,000+</p>
          <p className="text-sm text-gray-500">Thousands of personalized resumes crafted across roles, industries, and career levels.</p>
        </div>
        <div>
          <h4 className="font-bold text-gray-900 mb-4 border-b border-gray-200 pb-4">User Success Score</h4>
          <p className="font-serif text-3xl mb-3">95%</p>
          <p className="text-sm text-gray-500">Most users see improved ATS results and higher interview shortlisting rates.</p>
        </div>
      </div>

      {/* Gallery Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="relative h-48 rounded-2xl overflow-hidden group cursor-pointer">
          <img src="https://images.unsplash.com/photo-1542435503-956c469947f6?q=80&w=800&auto=format&fit=crop" alt="Pro Templates" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 shadow-lg">
            <Star size={14} className="text-amber-500" /> Pro Templates
          </div>
        </div>
        
        <div className="relative h-48 rounded-2xl overflow-hidden group cursor-pointer">
          <img src="https://images.unsplash.com/photo-1682687982501-1e5898cb8f4b?q=80&w=800&auto=format&fit=crop" alt="AI Resume Writing" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 shadow-lg">
            <Brain size={14} className="text-amber-500" /> AI Resume Writing
          </div>
        </div>
        
        <div className="relative h-48 rounded-2xl overflow-hidden group cursor-pointer">
          <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop" alt="Fast & Simple" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 shadow-lg">
            <CheckCircle2 size={14} className="text-amber-500" /> Fast & Simple
          </div>
        </div>
      </div>
      
    </section>
  );
}
