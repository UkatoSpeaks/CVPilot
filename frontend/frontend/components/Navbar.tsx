import React from 'react';
import Link from 'next/link';
import { ChevronDown, Brain } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between py-6 px-8 max-w-7xl mx-auto">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center text-white font-bold">
          <Brain size={20} />
        </div>
        <span className="font-serif text-xl font-bold tracking-tight">CVPilot</span>
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-600">
        <Link href="#" className="hover:text-gray-900 transition-colors">Home</Link>
        <Link href="#" className="flex items-center hover:text-gray-900 transition-colors">
          Features <ChevronDown size={14} className="ml-1" />
        </Link>
        <Link href="#" className="hover:text-gray-900 transition-colors">Resources</Link>
        <Link href="#" className="hover:text-gray-900 transition-colors">Templates</Link>
        <Link href="#" className="hover:text-gray-900 transition-colors">Pricing</Link>
      </div>

      {/* Auth Buttons */}
      <div className="flex items-center space-x-6">
        <Link href="#" className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
          Log In
        </Link>
        <Link href="#" className="text-sm font-medium bg-gray-900 text-white px-5 py-2.5 rounded-full hover:bg-gray-800 transition-colors">
          Sign Up
        </Link>
      </div>
    </nav>
  );
}
