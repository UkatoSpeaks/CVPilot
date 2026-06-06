import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import BenefitsSection from "@/components/BenefitsSection";

export default function Home() {
  return (
    <main className="p-4 md:p-8 w-full min-h-screen">
      <div className="bg-white w-full max-w-[1600px] mx-auto rounded-[2.5rem] shadow-sm overflow-hidden">
        <Navbar />
        <HeroSection />
        <FeaturesSection />
        <BenefitsSection />
        
        {/* Footer */}
        <footer className="py-8 text-center text-sm text-gray-500 border-t border-gray-100 mt-12">
          &copy; {new Date().getFullYear()} CVPilot. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
