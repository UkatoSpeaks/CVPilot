"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Link as LinkIcon, BarChart3, ChevronRight } from 'lucide-react';

export default function FeaturesSection() {
  return (
    <section className="py-24 px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="font-serif text-4xl md:text-5xl text-gray-900 mb-6">
          Features That Make<br />CVPilot Stand Out
        </h2>
        <p className="text-gray-500 text-lg">
          From AI-powered writing to ATS optimization, everything you need for a job-winning resume.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1: AI Writes it For You */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-[#4B554D] rounded-[2rem] p-8 md:p-10 text-white overflow-hidden relative group"
        >
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-3">AI Writes it For You</h3>
            <p className="text-gray-300 text-sm mb-8 max-w-md">
              AI helps you write professional summaries and bullet points that are clear, ATS-friendly, and sound confident instantly.
            </p>
            
            <div className="bg-white rounded-2xl p-5 text-gray-800 shadow-xl">
              <h4 className="font-bold mb-2">Professional Summary</h4>
              <p className="text-xs text-gray-500 mb-4">
                Write a 3-4 sentence statement that summarizes your role, experience & most importantly your biggest achievements.
              </p>
              <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-600 border border-gray-100">
                Experienced and effective Business Development Manager bringing forth significant value and a proven track record for management. After a proven track record of driving profit...
              </div>
            </div>
          </div>
        </motion.div>

        {/* Card 2: Guided Resume Flow */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-[#38433E] rounded-[2rem] p-8 md:p-10 text-white overflow-hidden relative group"
        >
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-3">Guided Resume Flow</h3>
            <p className="text-gray-300 text-sm mb-8 max-w-md">
              Build your resume step-by-step with clear instructions to save hours, no guesswork just follows and finish.
            </p>
            
            <div className="bg-white rounded-2xl p-5 text-gray-800 shadow-xl space-y-3">
              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100">
                <CheckCircle2 className="text-green-500" size={20} />
                <span className="font-medium text-sm">Step 1 - Personal Details</span>
              </div>
              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100">
                <CheckCircle2 className="text-green-500" size={20} />
                <span className="font-medium text-sm">Step 2 - Professional Summary</span>
              </div>
              <div className="flex items-center gap-3 bg-white p-3 rounded-xl border-2 border-amber-500 shadow-sm">
                <div className="w-5 h-5 rounded-full border-2 border-amber-500 flex items-center justify-center text-[10px] font-bold text-amber-500">3</div>
                <span className="font-bold text-sm">Step 3 - Skills</span>
              </div>
              <div className="flex gap-2 mt-2">
                <span className="text-xs bg-gray-100 px-3 py-1.5 rounded-lg">Management Skills</span>
                <span className="text-xs bg-gray-100 px-3 py-1.5 rounded-lg">Leadership</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Card 3: Resume Quality Score */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-[#576458] rounded-[2rem] p-8 md:p-10 text-white overflow-hidden relative group"
        >
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-3">Resume Quality Score</h3>
            <p className="text-gray-300 text-sm mb-8 max-w-md">
              See how strong your resume really is. Get instant feedback and clear improvement suggestions.
            </p>
            
            <div className="bg-white rounded-2xl p-6 text-gray-800 shadow-xl flex flex-col items-center">
              <div className="w-full flex justify-between items-center mb-6">
                <span className="font-bold">CVPilot Score</span>
                <span className="text-xs text-gray-400">My first resume</span>
              </div>
              <div className="relative w-32 h-16 flex items-end justify-center overflow-hidden mb-2">
                <div className="absolute top-0 w-32 h-32 border-[12px] border-gray-100 rounded-full"></div>
                <div className="absolute top-0 w-32 h-32 border-[12px] border-amber-500 rounded-full border-b-transparent border-l-transparent rotate-45"></div>
                <div className="text-2xl font-bold mb-1 z-10">46%</div>
              </div>
              <div className="text-xs text-amber-500 font-medium">Needs improvement</div>
            </div>
          </div>
        </motion.div>

        {/* Card 4: Match Any Job Instantly */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-[#6B5A4B] rounded-[2rem] p-8 md:p-10 text-white overflow-hidden relative group"
        >
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-3">Match Any Job Instantly</h3>
            <p className="text-gray-300 text-sm mb-8 max-w-md">
              Drop a job post link and let AI understand what recruiters want. Your resume gets tailored automatically for that role.
            </p>
            
            <div className="bg-white rounded-2xl p-6 text-gray-800 shadow-xl">
              <label className="text-xs font-bold mb-2 block">Paste a link to the job you want</label>
              <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl p-3 mb-4">
                <LinkIcon size={16} className="text-gray-400 mr-2" />
                <input 
                  type="text" 
                  value="https://linkedin.com/jobs/view/..." 
                  readOnly 
                  className="bg-transparent text-sm text-gray-600 outline-none w-full"
                />
                <CheckCircle2 size={16} className="text-green-500 ml-2" />
              </div>
              
              <div className="flex justify-center mt-2">
                <button className="flex items-center justify-center gap-2 w-full py-3 bg-blue-50 text-blue-600 font-medium text-sm rounded-xl">
                  <span className="font-bold">in</span> LinkedIn
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
