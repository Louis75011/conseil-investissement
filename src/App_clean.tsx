import React, { useState } from 'react';
import { AssessmentData } from './constants';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BilanSection from './components/BilanSection';
import SolutionsSection from './components/SolutionsSection';
import TrustSection from './components/TrustSection';
import ContactSection from './components/ContactSection';
import BannerSection from './components/BannerSection';
import Footer from './components/Footer';

export default function App() {
    const [assessmentData, setAssessmentData] = useState<AssessmentData | null>(null);

    const scrollToSection = (id: string) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-white">
            <Navbar onScrollTo={scrollToSection} />
            <Hero onScrollTo={scrollToSection} />
            <BilanSection
                assessmentData={assessmentData}
                onComplete={setAssessmentData}
                onReset={() => setAssessmentData(null)}
            />
            <SolutionsSection onScrollTo={scrollToSection} />
            <TrustSection />
            <ContactSection />
            <BannerSection />
            <Footer />
        </div>
    );
}
