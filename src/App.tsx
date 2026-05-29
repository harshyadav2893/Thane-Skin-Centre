import React, { useState, useEffect } from 'react';
import Logo from './components/Logo';
import PatientResourcesGrid from './components/PatientResourcesGrid';
import PublicationsSection from './components/PublicationsSection';
import FAQAccordion from './components/FAQAccordion';
import BookingWidget from './components/BookingWidget';
import { SERVICE_GROUPS } from './data';
import {
  Phone,
  Mail,
  Clock,
  MapPin,
  ArrowUpRight,
  ChevronDown,
  BookOpen,
  Calendar,
  MessageSquare,
  Award,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Shield,
  Heart,
  Users,
  Building,
  Menu,
  X,
  Stethoscope,
  Bookmark,
  GraduationCap
} from 'lucide-react';

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string>("group-1");

  // Handle shrink on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticking navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col font-sans gradient-mesh selection:bg-cyan-500/10">
      
      {/* ──────────────────────────────────────
          SECTION 1: NAVBAR
          ────────────────────────────────────── */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-white/95 backdrop-blur-md py-3 shadow-[0_4px_30px_rgba(15,76,76,0.03)] border-b border-teal-50' 
            : 'bg-transparent py-5 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo area */}
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="focus:outline-none">
              <Logo variant="light" />
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-7">
              <button 
                onClick={() => scrollToSection('home')} 
                className="text-xs font-semibold tracking-wider uppercase text-slate-600 hover:text-[#0e7490] transition cursor-pointer"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('about')} 
                className="text-xs font-semibold tracking-wider uppercase text-slate-600 hover:text-[#0e7490] transition cursor-pointer"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('services')} 
                className="text-xs font-semibold tracking-wider uppercase text-slate-600 hover:text-[#0e7490] transition cursor-pointer"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection('publications')} 
                className="text-xs font-semibold tracking-wider uppercase text-slate-600 hover:text-[#0e7490] transition cursor-pointer"
              >
                Research
              </button>
              <button 
                onClick={() => scrollToSection('resources')} 
                className="text-xs font-semibold tracking-wider uppercase text-slate-600 hover:text-[#0e7490] transition cursor-pointer"
              >
                Patient Resources
              </button>
              <button 
                onClick={() => scrollToSection('faq')} 
                className="text-xs font-semibold tracking-wider uppercase text-slate-600 hover:text-[#0e7490] transition cursor-pointer"
              >
                FAQ
              </button>
              <button 
                onClick={() => scrollToSection('contact')} 
                className="text-xs font-semibold tracking-wider uppercase text-slate-600 hover:text-[#0e7490] transition cursor-pointer"
              >
                Contact
              </button>
            </nav>

            {/* Desktop Action Header CTA */}
            <div className="hidden md:flex items-center gap-4">
              <a 
                href="tel:9820602428" 
                className="text-xs font-mono font-bold text-slate-700 hover:text-[#0e7490] transition flex items-center gap-1"
              >
                <Phone className="w-3.5 h-3.5 text-[#e0533c]" /> 9820602428
              </a>
              <button 
                onClick={() => scrollToSection('booking')}
                className="px-5 py-2.5 rounded-xl bg-[#0e7490] hover:bg-[#0f4c4c] text-white text-xs font-bold font-sans tracking-wide transition-all hover:translate-y-[-1px] active:translate-y-[1px] shadow-sm cursor-pointer"
              >
                Book Appointment
              </button>
            </div>

            {/* Mobile menu toggle */}
            <div className="md:hidden flex items-center gap-3">
              <a 
                href="tel:9820602428" 
                className="p-2 rounded-xl bg-slate-100 text-slate-800 hover:text-[#0e7490] transition flex items-center justify-center"
                title="Call Support Dialpad"
              >
                <Phone className="w-4 h-4 text-[#e0533c]" />
              </a>
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl bg-slate-100 text-slate-800 transition"
                aria-label="Toggle Mobile Controls Dashboard"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu expanded container */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-100 p-6 animate-fade-in-up shadow-xl space-y-4">
            <div className="flex flex-col gap-3 font-sans">
              <button onClick={() => scrollToSection('home')} className="text-left py-2 border-b border-slate-50 text-xs font-bold tracking-wider uppercase text-slate-700">Home</button>
              <button onClick={() => scrollToSection('about')} className="text-left py-2 border-b border-slate-50 text-xs font-bold tracking-wider uppercase text-slate-700">About Clinic</button>
              <button onClick={() => scrollToSection('services')} className="text-left py-2 border-b border-slate-50 text-xs font-bold tracking-wider uppercase text-slate-700">Clinical Specialties</button>
              <button onClick={() => scrollToSection('publications')} className="text-left py-2 border-b border-slate-50 text-xs font-bold tracking-wider uppercase text-slate-700">Publications & Books</button>
              <button onClick={() => scrollToSection('resources')} className="text-left py-2 border-b border-slate-50 text-xs font-bold tracking-wider uppercase text-slate-700">Patient Resources</button>
              <button onClick={() => scrollToSection('faq')} className="text-left py-2 border-b border-slate-50 text-xs font-bold tracking-wider uppercase text-slate-700">FAQ Helpdesk</button>
              <button onClick={() => scrollToSection('contact')} className="text-left py-2 border-b border-slate-50 text-xs font-bold tracking-wider uppercase text-slate-700">My Location</button>
            </div>
            
            <div className="pt-3 flex flex-col gap-2.5">
              <a 
                href="mailto:support@thaneskincentre.com?subject=Request%20for%20teleconsultation"
                className="py-3 px-4 rounded-xl border border-slate-200 text-slate-700 text-center text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Mail className="w-4 h-4 text-slate-400" /> Teleconsult Request
              </a>
              <button 
                onClick={() => scrollToSection('booking')}
                className="py-3 px-4 rounded-xl bg-[#e0533c] text-white text-center text-xs font-bold tracking-wide"
              >
                Book Appointment Room
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ──────────────────────────────────────
          SECTION 2: HERO SECTION WITH DECORATIVE ACCENTS
          ────────────────────────────────────── */}
      <section id="home" className="pt-32 pb-20 md:pt-40 md:pb-28 relative overflow-hidden">
        {/* Subtle decorative mesh or soft green circles, no aggressive blobs */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-700/5 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-orange-700/2 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Headline Column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              {/* Trust Badge Tagline */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#f0f7f7] border border-[#d5e9e8] rounded-full text-[11px] font-mono font-bold tracking-wider text-cyan-800 uppercase">
                <Award className="w-3.5 h-3.5 text-[#e0533c]" />
                Established since 2002 • Clinical Excellence
              </div>

              {/* Master Headline */}
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.08] max-w-2xl">
                Thane&apos;s Trusted Dermatologist — <span className="text-[#0e7490] underline decoration-[#e0533c]/20 decoration-4">25 Years</span> of Skin, Hair & Nail Care
              </h1>

              {/* Mission Subtitle */}
              <p className="text-base sm:text-lg text-slate-600 font-sans leading-relaxed max-w-xl">
                Complete space for honest skin diagnostics. At Thane Skin Centre, we provide a positive partnership for our patients — with counseling at the physical core of every treatment journey.
              </p>

              {/* Hero Call to Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-3">
                <button
                  onClick={() => scrollToSection('booking')}
                  className="px-7 py-3.5 bg-[#e0533c] hover:bg-[#c8432c] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-[#e0533c]/15 hover:shadow-xl transition-all cursor-pointer"
                >
                  Book Appointment Now
                </button>
                <button
                  onClick={() => scrollToSection('services')}
                  className="px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 text-xs font-bold uppercase tracking-wider rounded-xl border border-slate-200 transition-all cursor-pointer"
                >
                  View Specialties
                </button>
              </div>

              {/* Affiliation Mini Ribbon */}
              <div className="pt-8 border-t border-slate-100 flex flex-wrap items-center gap-6 text-xs text-slate-500 font-sans">
                <span className="font-bold text-slate-400 font-mono tracking-widest uppercase">Affiliations:</span>
                <a 
                  href="http://www.dishalaser.com/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-1 hover:text-[#0e7490] transition-colors group cursor-pointer"
                  title="Visit Disha Skin and Laser Institute (opens in new tab)"
                >
                  <Building className="w-4 h-4 text-slate-400 group-hover:text-[#0e7490]" />
                  <span>Disha Skin & Laser Institute</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <span className="text-slate-300">|</span>
                <span className="flex items-center gap-1">
                  <Heart className="w-4 h-4 text-emerald-500" />
                  <span>Bethany Hospital, Thane</span>
                </span>
              </div>
            </div>

            {/* Right Doctor Spotlight Floating Glass-Card (SIGNATURE DESIGN CHOICE) */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md bg-white/90 backdrop-blur-md rounded-3xl border border-slate-200 shadow-2xl overflow-hidden p-6 sm:p-8">
                
                {/* Embedded Doctor Portrait Circle Frame or elegant clinical placeholder */}
                <div className="flex items-center gap-4 pb-6 border-b border-slate-100">
                  <div className="relative w-16 h-16 rounded-2xl bg-cyan-50 border border-slate-100 flex items-center justify-center flex-shrink-0">
                    <Stethoscope className="w-8 h-8 text-[#0e7490]" />
                    <span className="absolute bottom-[-4px] right-[-4px] w-5 h-5 bg-[#e0533c] text-white font-bold r-full flex items-center justify-center text-[9px] rounded-full">
                      25+
                    </span>
                  </div>
                  <div>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 leading-tight">Dr. Vinay V. Gopalani</h2>
                    <p className="text-xs font-semibold text-[#0e7490] font-sans mt-0.5 uppercase tracking-wider">Senior Dermatologist</p>
                    <p className="text-[10px] text-slate-400 font-mono mt-0.5">DNB Dermatology & Venereology (2000)</p>
                  </div>
                </div>

                {/* Main clinical metrics */}
                <div className="grid grid-cols-2 gap-4 py-6 border-b border-slate-100">
                  <div className="bg-[#f0f7f7] p-3.5 rounded-2xl text-left">
                    <span className="block text-[10px] font-mono font-bold text-[#0e7490] tracking-widest uppercase mb-1">Established</span>
                    <span className="font-serif text-2xl font-extrabold text-slate-800 leading-none">2002</span>
                    <span className="block text-[10px] text-slate-400 font-sans mt-0.5">Thane West Clinic</span>
                  </div>
                  <div className="bg-[#fdf3f1] p-3.5 rounded-2xl text-left">
                    <span className="block text-[10px] font-mono font-bold text-orange-900/60 tracking-widest uppercase mb-1">Patients</span>
                    <span className="font-serif text-2xl font-extrabold text-slate-800 leading-none">100,000+</span>
                    <span className="block text-[10px] text-slate-400 font-sans mt-0.5">Treated Digitally & Locally</span>
                  </div>
                </div>

                {/* Dr. Gopalani Mini-Quote */}
                <div className="pt-6 relative text-left">
                  <span className="absolute top-3 left-0 text-5xl font-serif text-[#0e7490]/10 select-none leading-none">&apos;&apos;</span>
                  <p className="font-sans italic text-slate-500 font-medium text-xs leading-relaxed pl-4">
                    &quot;We don&apos;t practice transactional medicine. Counseling and helping patients participate in their cure forms the cornerstone of every single recommendation we layout.&quot;
                  </p>
                  <div className="mt-4 text-xs font-bold text-[#e0533c] flex items-center gap-1.5 pl-4 cursor-pointer hover:underline" onClick={() => scrollToSection('doctor')}>
                    <span>Read Dr. Gopalani&apos;s biography →</span>
                  </div>
                </div>

              </div>
              
              {/* Backside abstract subtle orange accent ring */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 border-4 border-[#e0533c]/10 rounded-full -z-10" />
            </div>

          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────
          SECTION 3: ABOUT THE CLINIC
          ────────────────────────────────────── */}
      <section id="about" className="py-20 bg-white border-y border-slate-100 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Narrative Block */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <span className="text-xs font-mono font-bold text-[#e0533c] tracking-widest uppercase block">
                Two Decades of Care
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                Honest Dermatological Solutions, Centrally Located in Thane West
              </h2>
              
              <div className="h-0.5 w-16 bg-[#0e7490] rounded" />

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans mt-4">
                Thane Skin Centre is a dedicated dermatological centre that has been providing reliable and simple medical and cosmetic solutions for more than two decades. Based centrally near Ram Maruti Road in the core of Thane West, the practice is crafted specifically to empower patient knowledge above quick sales. 
              </p>

              {/* Core Philosophy Splitters */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="p-5 border border-slate-100 rounded-2xl bg-slate-50/50">
                  <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-800 flex items-center justify-center font-bold mb-3">
                    M
                  </div>
                  <h4 className="font-serif font-bold text-base text-slate-800 mb-1">Our Mission</h4>
                  <p className="text-xs text-slate-500 font-sans leading-relaxed">
                    To provide a positive partnership for patients during their treatment journey and to keep clinical counseling as the ultimate cornerstone of our process.
                  </p>
                </div>

                <div className="p-5 border border-slate-100 rounded-2xl bg-slate-50/50">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold mb-3">
                    V
                  </div>
                  <h4 className="font-serif font-bold text-base text-slate-800 mb-1">Our Vision</h4>
                  <p className="text-xs text-slate-500 font-sans leading-relaxed">
                    To continually stand as India&apos;s most patient-friendly, honest, and scientifically grounded dermatological consulting centre.
                  </p>
                </div>
              </div>

              {/* Affiliation Box */}
              <div className="mt-6 p-6 border border-slate-200/80 bg-[#f0f7f7] rounded-3xl flex items-start gap-4">
                <Building className="w-6 h-6 text-[#0e7490] flex-shrink-0 mt-0.5" />
                <div className="space-y-2">
                  <h4 className="font-serif font-bold text-slate-800 text-sm leading-tight">Advanced Surgical & Laser Affiliation</h4>
                  <p className="text-xs text-[#0f4c4c] font-sans leading-relaxed">
                    While clinical diagnostics take place at our main Maruti Road center, all highly complex dermatosurgical procedures, advanced laser skin revisions, and comprehensive light therapies are carried out through our direct affiliation with <strong>Disha Skin and Laser Institute</strong>.
                  </p>
                  <a 
                    href="http://www.dishalaser.com/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#e0533c] hover:text-[#c8432c] hover:underline pt-1"
                  >
                    View Disha Skin & Laser Institute website
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

            </div>

            {/* Right Matrix Metrics card (Asymmetric design point 1) */}
            <div className="lg:col-span-5 bg-gradient-to-b from-slate-50 to-slate-100/60 p-6 sm:p-8 rounded-3xl border border-slate-200">
              <h3 className="font-serif font-bold text-lg text-slate-900 pb-3 border-b border-slate-200 text-left">
                Thane Skin Centre at a Glance
              </h3>
              
              <ul className="mt-6 space-y-4 text-left font-sans text-sm text-slate-600">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-cyan-100 text-[#0e7490] flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5">✓</span>
                  <div>
                    <strong className="text-slate-800 block">Founded in 2002</strong>
                    <span>Providing continuous healthcare over 24 years of operation.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-cyan-100 text-[#0e7490] flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5">✓</span>
                  <div>
                    <strong className="text-slate-800 block">Wide Care Scope</strong>
                    <span>Specialized treatment for all skin, hair, nail, genital diseases, and aesthetic needs.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-cyan-100 text-[#0e7490] flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5">✓</span>
                  <div>
                    <strong className="text-slate-800 block">100k+ Successful Outcomes</strong>
                    <span>Respected medical and procedural trust index based in Thane West city.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-cyan-100 text-[#0e7490] flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5">✓</span>
                  <div>
                    <strong className="text-slate-800 block">Centrally Located</strong>
                    <span>Direct and convenient access opposite the famous Gajanan Maharaj Mandir on Ram Maruti Road.</span>
                  </div>
                </li>
              </ul>

              {/* Dynamic Clinic Time Slot Warning */}
              <div className="mt-8 pt-5 border-t border-slate-200 text-left flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#e0533c] flex-shrink-0" />
                <div className="text-xs">
                  <p className="font-bold text-slate-800">Closed on Sundays</p>
                  <p className="text-slate-500 font-medium">Monday to Saturday: 9:30 AM – 8:00 PM</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────
          SECTION 4: DOCTOR SPOTLIGHT
          ────────────────────────────────────── */}
      <section id="doctor" className="py-20 bg-slate-50/50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="text-xs font-mono font-bold text-[#e0533c] uppercase tracking-widest block">
              Meet the Senior Dermatologist
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Dr. Vinay V. Gopalani
            </h2>
            <p className="text-xs font-mono text-cyan-800 font-semibold uppercase bg-cyan-50 border border-cyan-100 py-1 px-3 rounded-full inline-block">
              Clinical Pracitioner Since 2000 • 25+ Years Experience
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Biography & Achievements column */}
            <div className="lg:col-span-7 text-left space-y-6 order-2 lg:order-1">
              <div>
                <span className="text-xs font-mono font-bold text-[#e0533c] uppercase tracking-wider block mb-1">
                  Academic Credentials
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-800">
                  Respected Academic and Consultant
                </h3>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed font-sans">
                Dr. Vinay V. Gopalani is an alumnus of the prestigious <strong>L.T.M. Medical College</strong>. He obtained his Diplomate in Dermatology and Venereology from the National Board of Examinations in Delhi in 2000, and has been practicing advanced clinical dermatology since. Over his 25+ years of active practice, he has successfully diagnosed and designed treatments for more than 100,000 patients in Thane and neighboring areas.
              </p>

              {/* Achievements & Academic Bullet Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans text-slate-600">
                <div className="p-4 rounded-xl border border-slate-50 bg-slate-50/50 space-y-1.5">
                  <Award className="w-4 h-4 text-[#e0533c]" />
                  <strong className="text-slate-800 block">Honorary Consultant</strong>
                  <span>Counseling and practitioner consultant at Bethany Hospital, Thane.</span>
                </div>
                
                <div className="p-4 rounded-xl border border-slate-50 bg-slate-50/50 space-y-1.5">
                  <Bookmark className="w-4 h-4 text-[#e0533c]" />
                  <strong className="text-slate-800 block">Founding Member</strong>
                  <span>Co-founder of the regional Disha Skin and Laser Institute, pioneering medical clinical group practice.</span>
                </div>

                <div className="p-4 rounded-xl border border-slate-50 bg-slate-50/50 space-y-1.5">
                  <GraduationCap className="w-4 h-4 text-[#0e7490]" />
                  <strong className="text-slate-800 block">Practioner Trainer</strong>
                  <span>Actively mentors and trains junior and upcoming regional clinical dermatologists.</span>
                </div>

                <div className="p-4 rounded-xl border border-slate-50 bg-slate-50/50 space-y-1.5">
                  <BookOpen className="w-4 h-4 text-[#0e7490]" />
                  <strong className="text-slate-800 block">Published Scholar</strong>
                  <span>Author of notable dermatological books, chapters, and international research works.</span>
                </div>
              </div>

              {/* Profile citation quotes */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs">
                  <p className="font-bold text-slate-800 leading-none">Core Areas of Interest:</p>
                  <p className="text-slate-500 mt-1">Clinical Dermatology, Pediatric Dermatology, Targeted Phototherapy</p>
                </div>
                
                <button
                  onClick={() => scrollToSection('publications')}
                  className="px-4 py-2 text-xs font-semibold text-[#0e7490] hover:text-[#0f4c4c] bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-xl transition-all cursor-pointer flex items-center gap-1"
                >
                  View scholarly papers below
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Visual Column Profile Badge */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#0f4c4c] to-teal-950 text-white p-6 sm:p-8 rounded-2xl relative overflow-hidden order-1 lg:order-2 self-stretch flex flex-col justify-between">
              {/* Back elements circles */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-teal-800/30 rounded-full blur-xl" />
              
              <div className="space-y-4 relative">
                <span className="text-[10px] font-mono tracking-widest text-[#e0533c] uppercase font-bold bg-[#e0533c]/10 py-0.5 px-2 rounded-md inline-block">
                  PRACTITIONER PORTFOLIO
                </span>
                
                <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center font-serif text-2xl font-bold">
                  Dr
                </div>

                <h3 className="font-serif text-2xl font-bold leading-snug">
                  Dr. Vinay V. Gopalani
                </h3>
                <p className="text-xs text-teal-100 border-l-2 border-[#e0533c] pl-3 leading-relaxed font-sans">
                  Diplomate in Dermatology and Venereology from the National Board of Examination, practicing with honesty with Thane Skin Centre since 2002.
                </p>
              </div>

              <div className="pt-8 space-y-3 relative">
                <p className="text-[10px] font-mono tracking-wider text-teal-300 uppercase leading-none font-bold">HONORARY COMMITTMENT</p>
                
                <div className="text-xs space-y-1 text-slate-100 font-sans font-medium">
                  <p>• Alumni of L.T.M. Medical College</p>
                  <p>• Honorary Consultant, Bethany Hospital</p>
                  <p>• Founding Member, Disha Skin and Laser Institute</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────
          SECTION 5: SERVICES (ASYMMETRIC GRAPHIC STUDY)
          ────────────────────────────────────── */}
      <section id="services" className="py-20 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-left space-y-4 mb-12">
            <span className="text-xs font-mono font-bold text-[#e0533c] uppercase tracking-widest block">
              Dermatological Services
            </span>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-none max-w-2xl">
                Diagnostic and Therapy Specialties Grouped Editorially
              </h2>
              <p className="text-xs text-slate-500 font-sans max-w-sm">
                Clean, honest counseling and clinical care split into 5 categories based on medical requirements. Select items to see lists.
              </p>
            </div>
            <div className="h-0.5 w-16 bg-[#0e7490] rounded mt-2" />
          </div>

          {/* Asymmetric layout selector tabs vs. list details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Nav menu list (asymmetric design points 2) */}
            <div className="lg:col-span-5 space-y-3">
              {SERVICE_GROUPS.map((group) => {
                const isActive = selectedServiceId === group.id;
                return (
                  <button
                    key={group.id}
                    onClick={() => setSelectedServiceId(group.id)}
                    className={`w-full text-left p-5 rounded-2xl border text-slate-700 transition-all cursor-pointer flex justify-between items-center group ${
                      isActive
                        ? 'border-[#0e7490] bg-[#0e7490]/5 shadow-sm'
                        : 'border-slate-100 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="max-w-[90%] text-left">
                      <span className={`text-[10px] font-mono font-bold uppercase tracking-wider block mb-1 ${
                        isActive ? 'text-[#e0533c]' : 'text-slate-400'
                      }`}>
                        {group.id === 'group-1' ? 'Clinical Care' : group.id === 'group-2' ? 'Follicular & Scalp' : group.id === 'group-3' ? 'Non-Surgical Aesthetics' : group.id === 'group-4' ? 'Lasers' : 'Specialized Surgery'}
                      </span>
                      <h4 className={`font-serif text-base sm:text-lg font-bold leading-tight ${
                        isActive ? 'text-[#0e7490]' : 'text-slate-800'
                      }`}>
                        {group.title}
                      </h4>
                    </div>
                    <ChevronRight className={`w-5 h-5 flex-shrink-0 transition-transform ${
                      isActive ? 'text-[#0e7490] translate-x-1' : 'text-slate-300 group-hover:text-slate-500'
                    }`} />
                  </button>
                );
              })}
            </div>

            {/* Right detailed list panel */}
            <div className="lg:col-span-7 bg-slate-50/50 border border-slate-200/80 rounded-3xl p-6 sm:p-8 min-h-[460px] flex flex-col justify-between text-left">
              <div>
                {/* Active Group Description Header */}
                {SERVICE_GROUPS.map((group) => {
                  if (group.id !== selectedServiceId) return null;
                  return (
                    <div key={group.id} className="space-y-3 mb-6 pb-6 border-b border-slate-200">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#e0533c]" />
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">THANE CLINICAL FOCUS</span>
                      </div>
                      
                      <h3 className="font-serif text-2xl font-bold text-slate-800 leading-tight">
                        {group.title}
                      </h3>
                      
                      <p className="text-sm text-slate-500 leading-relaxed font-sans">
                        {group.description}
                      </p>
                    </div>
                  );
                })}

                {/* Items List */}
                {SERVICE_GROUPS.map((group) => {
                  if (group.id !== selectedServiceId) return null;
                  return (
                    <ul key={group.id} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {group.items.map((item, id) => (
                        <li 
                          key={id}
                          className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-slate-100 font-sans text-xs sm:text-sm text-slate-600 leading-relaxed font-semibold shadow-sm transition-all hover:translate-x-1"
                        >
                          <span className="text-[#0e7490] font-bold select-none mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  );
                })}
              </div>

              {/* Contact Redirect from Service Detail Area */}
              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-slate-400 font-sans text-center sm:text-left">
                  Need custom recommendations or surgical evaluations?
                </span>
                
                <button
                  onClick={() => scrollToSection('booking')}
                  className="px-4 py-2.5 bg-[#0e7490] hover:bg-[#0f4c4c] text-white font-bold text-xs rounded-xl transition cursor-pointer"
                >
                  Book Slot For This Service
                </button>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────
          SECTION 6: TELECONSULTATION NOTICE (CALLOUT BLOCK)
          ────────────────────────────────────── */}
      <section className="py-12 bg-white scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="p-6 sm:p-8 bg-gradient-to-r from-slate-50 to-[#f0f7f7] border border-[#d5e9e8] rounded-3xl relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6 text-left">
            {/* Visual pattern accent */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-[#e0533c]/5 rounded-bl-3xl" />
            
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#e0533c]/10 text-xs font-bold text-[#e0533c]-800 tracking-wide uppercase">
                <Sparkles className="w-3.5 h-3.5 text-[#e0533c]" /> Existing Patients
              </span>
              
              <h3 className="font-serif text-lg sm:text-xl font-bold text-slate-800 leading-snug">
                Teleconsultations Available
              </h3>
              
              <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed max-w-xl">
                We are offering teleconsultations for our existing patients. To request a teleconsultation, drop us a mail at <a href="mailto:support@thaneskincentre.com?subject=Request%20for%20teleconsultation" className="font-bold text-[#0e7490] hover:underline">support@thaneskincentre.com</a> and we will advise you accordingly.
              </p>
            </div>

            <a
              href="mailto:support@thaneskincentre.com?subject=Request%20for%20teleconsultation"
              className="px-5 py-3 relative bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 hover:border-[#0e7490] transition flex items-center justify-center gap-1.5 whitespace-nowrap self-stretch sm:self-auto cursor-pointer"
            >
              <Mail className="w-4 h-4 text-[#e0533c]" /> Request by Email
            </a>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────
          SECTION 7: PUBLICATIONS & RESEARCH
          ────────────────────────────────────── */}
      <section id="publications" className="py-20 bg-slate-50/50 border-t border-slate-100 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
            <span className="text-xs font-mono font-bold text-[#e0533c] uppercase tracking-widest block">
              Scholarly Footprint
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
              Research & Academic Publications
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-sans max-w-xl mx-auto leading-relaxed">
              Dr. Vinay Gopalani is committed to evidence-based medicine, having co-authored standard textbook chapters, authored books and contributed peer-reviewed research in the field of dermatology.
            </p>
            <div className="h-0.5 w-12 bg-[#0e7490] rounded mx-auto mt-2" />
          </div>

          <PublicationsSection />

        </div>
      </section>

      {/* ──────────────────────────────────────
          SECTION 8: PATIENT RESOURCES (UNDERSTANDING YOUR SKIN)
          ────────────────────────────────────── */}
      <section id="resources" className="py-20 bg-white border-y border-slate-100 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header block */}
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
            <span className="text-xs font-mono font-bold text-[#e0533c] uppercase tracking-widest block">
              Patient Education Archive
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Understanding Your Skin
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed">
              Understanding the disease is the most important step in treatment. We have collated resources from various sources to help you understand common conditions better. We will keep adding to these resources.
            </p>
            <div className="h-0.5 w-12 bg-[#0e7490] rounded mx-auto mt-2" />
          </div>

          <PatientResourcesGrid />

          {/* Visit official blog callout at end of section as instructed */}
          <div className="mt-14 max-w-xl mx-auto bg-slate-50 border border-slate-100 p-6 rounded-2xl text-center">
            <p className="text-xs text-slate-500 font-serif mb-3 italic">
              &quot;Keep checking our blog for the latest articles about skin, hair and nail disease awareness.&quot;
            </p>
            <a
              href="https://www.thaneskincentre.com/post/let-s-talk-about-skin"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold font-sans text-[#e0533c] hover:text-[#c8432c] group"
            >
              Visit our blog
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

        </div>
      </section>

      {/* ──────────────────────────────────────
          SECTION 9: BLOG TEASER
          ────────────────────────────────────── */}
      <section className="py-16 bg-slate-50/50 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4">
          <span className="text-xs font-mono font-bold text-[#e0533c] uppercase tracking-widest block mb-4 text-center">
            Featured Article Spot
          </span>
          
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center gap-6 text-left">
            {/* Minimalist document page aesthetic placeholder */}
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-orange-50 border border-orange-100/70 text-[#e0533c] flex items-center justify-center flex-shrink-0">
              <BookOpen className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>

            <div className="flex-1 space-y-2">
              <h3 className="font-serif text-lg sm:text-xl font-bold text-slate-800">
                Let&apos;s Talk About Skin
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans font-medium">
                Deep dive into clinical eczema responses, persistent dandruff myths, and evidence-guided hair transplant expectations compiled direct from our active cases.
              </p>
            </div>

            <a
              href="https://www.thaneskincentre.com/post/let-s-talk-about-skin"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 bg-[#e0533c] hover:bg-[#c8432c] text-white font-sans font-bold text-xs rounded-xl shadow-sm transition whitespace-nowrap self-stretch md:self-auto text-center"
            >
              Read More
            </a>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────
          SECTION 10: FAQ CLINICAL MODULE
          ────────────────────────────────────── */}
      <section id="faq" className="py-20 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
            <span className="text-xs font-mono font-bold text-[#e0533c] uppercase tracking-widest block">
              Patient Questions answered
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
              Frequently Answered Questions
            </h2>
            <p className="text-xs text-slate-500 font-sans max-w-sm mx-auto">
              Answers regarding our timings, fees, booking processes, and care channels.
            </p>
            <div className="h-0.5 w-12 bg-[#0e7490] rounded mx-auto mt-2" />
          </div>

          <FAQAccordion />

        </div>
      </section>

      {/* ──────────────────────────────────────
          SECTION 11: LOCATION + CONTACT (designed map panel)
          ────────────────────────────────────── */}
      <section id="contact" className="py-20 bg-[#f0f7f7]/30 border-y border-slate-100 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Details panel */}
            <div className="lg:col-span-5 text-left flex flex-col justify-between space-y-8">
              
              <div className="space-y-4">
                <span className="text-xs font-mono font-bold text-[#e0533c] uppercase tracking-widest block">
                  Find Us in Thane West
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
                  Reach Our Clinic Location Directly
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans font-medium">
                  Centrally situated near primary roads. Directly opposite ICICI Bank and Ram Maruti Road intersections. We support active step inquiries.
                </p>
                <div className="h-0.5 w-16 bg-[#0e7490] rounded mt-2" />
              </div>

              {/* Physical details block */}
              <div className="space-y-4 font-sans text-xs sm:text-sm">
                
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#e0533c] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800 block text-xs uppercase tracking-wider mb-0.5 font-mono">Clinic Address</strong>
                    <address className="not-italic text-slate-600 leading-relaxed font-medium">
                      104, Sopan Society B Wing,<br />
                      Opposite ICICI Bank and Opposite Gajanan Maharaj Mandir,<br />
                      Ram Maruti Road, Thane (West)
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#e0533c] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800 block text-xs uppercase tracking-wider mb-0.5 font-mono">Working Hours</strong>
                    <p className="text-slate-600 leading-relaxed font-semibold">
                      Monday to Saturday — 9:30 AM to 8:00 PM<br />
                      <span className="text-[#0e7490] text-xs font-bold leading-normal font-sans">(By Appointment Only)</span><br />
                      Sunday — Closed
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#e0533c] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800 block text-xs uppercase tracking-wider mb-0.5 font-mono">Digital Support Desk</strong>
                    <p className="text-slate-600 leading-relaxed font-semibold">
                      support@thaneskincentre.com
                    </p>
                  </div>
                </div>

              </div>

              {/* Instant Trust Floating checklist as requested */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 text-xs">
                <p className="font-bold text-slate-800 mb-2.5 font-mono uppercase tracking-wider">Quick Facts Checklist</p>
                <ul className="space-y-1.5 font-medium text-slate-600 font-sans">
                  <li className="flex items-center gap-2">✦ Centrally located in Thane West</li>
                  <li className="flex items-center gap-2">✦ Opposite ICICI Bank — easy to find</li>
                  <li className="flex items-center gap-2">✦ By appointment only — no waiting</li>
                  <li className="flex items-center gap-2">✦ Affiliated to Disha Skin & Laser Institute</li>
                </ul>
              </div>

              {/* Local Trust Text */}
              <p className="text-[11px] font-mono text-slate-400 italic">
                &quot;Serving patients from Thane West and surrounding areas for over two decades.&quot;
              </p>

            </div>

            {/* Embedded maps side (asymmetric graphic study component 3) */}
            <div className="lg:col-span-7 rounded-3xl border border-slate-200 overflow-hidden shadow-md flex flex-col justify-between bg-white">
              {/* Map embed iframe */}
              <div className="w-full h-80 sm:h-96 bg-slate-100 relative">
                <iframe 
                  title="Thane Skin Centre Map Location opposite ICICI Bank"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.1726715693073!2d72.97341257599026!3d19.187654148443!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b93b5a7a9355%3A0xe5aefbc8b209865!2sThane%20Skin%20Centre%20Dr.%20Vinay%20Gopalani!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true}
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale contrast-[1.05]"
                />
              </div>

              {/* Interactive buttons bar bottom map layout */}
              <div className="p-4 bg-slate-50 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <a 
                  href="tel:9820602428"
                  className="py-2.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 font-sans font-bold text-xs text-center flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#e0533c]" /> 9820602428
                </a>
                
                <a 
                  href="https://wa.me/919820602428"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 rounded-xl bg-[#0e7490] hover:bg-[#0f4c4c] text-white font-sans font-bold text-xs text-center flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> WhatsApp Support
                </a>

                <a 
                  href="https://maps.google.com/?q=Thane+Skin+Centre+Dr.+Vinay+Gopalani+Sopan+Society+Ram+Maruti+Road+Thane+West"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 rounded-xl bg-[#e0533c] hover:bg-[#c8432c] text-white font-sans font-bold text-xs text-center flex items-center justify-center gap-1.5"
                >
                  Get Directions Map
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────
          SECTION 12: CLINICAL FINAL CTA & BOOKING WIDGET SLOT
          ────────────────────────────────────── */}
      <section id="booking" className="py-20 bg-gradient-to-br from-teal-950 to-[#0f4c4c] text-white relative overflow-hidden scroll-mt-20">
        <div className="absolute top-1/2 left-0 w-80 h-80 bg-cyan-700/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Narrative copy column */}
            <div className="lg:col-span-6 text-left space-y-6">
              <span className="text-xs font-mono font-bold tracking-widest text-teal-300 uppercase">
                TAKE THE FIRST STEP TODAY
              </span>
              
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                Take the First Step Toward Healthier Skin
              </h2>
              
              <p className="text-xs sm:text-sm text-teal-100/90 leading-relaxed max-w-lg font-sans">
                Join over 100,000+ satisfied local and international patients cared for since 2002. Ensure your clinical symptoms get prioritized by experienced, peer-respected senior practitioners. We look forward to welcome you.
              </p>

              <div className="pt-4 space-y-3 font-sans text-xs">
                <div className="flex items-center gap-2 text-teal-200">
                  <span className="text-[#e2733b]">✦</span> 25+ Years of Certified Academic & Practical Excellence
                </div>
                <div className="flex items-center gap-2 text-teal-200">
                  <span className="text-[#e2733b]">✦</span> Honest Medical-grade Recommendations; no sales-upsells
                </div>
                <div className="flex items-center gap-2 text-teal-200">
                  <span className="text-[#e2733b]">✦</span> Direct Referral channels with Disha Laser & Surgery Institute
                </div>
              </div>

              {/* Direct tel shortcut */}
              <div className="pt-4">
                <a 
                  href="tel:9820602428" 
                  className="inline-flex items-center gap-2 text-white hover:text-teal-200 font-mono font-bold text-sm bg-teal-900/60 p-3 rounded-2xl border border-teal-800"
                >
                  <Phone className="w-4 h-4 text-[#e0533c]" /> Quick Dial: 9820602428
                </a>
              </div>
            </div>

            {/* Right Widget column */}
            <div className="lg:col-span-6">
              <BookingWidget />
            </div>

          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────
          SECTION 13: FOOTER
          ────────────────────────────────────── */}
      <footer className="bg-slate-900 text-slate-100 pt-16 pb-26 md:pb-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-slate-800">
            
            {/* Logo, tagline, and details columns */}
            <div className="md:col-span-5 space-y-4 text-left">
              <Logo variant="white" />
              
              <p className="text-xs text-slate-400 font-sans leading-relaxed max-w-sm pt-2">
                Providing trustworthy, patient-centric, and medically grounded dermatological advice continuously in Thane West city since 2002. Let&apos;s build a positive healing partnership together.
              </p>
              
              <div className="text-xs text-slate-400 space-y-1">
                <p className="font-bold text-slate-300">Dr. Vinay V. Gopalani (Senior Dermatologist)</p>
                <p>Honorary Consultant at Bethany Hospital</p>
                <p>Disha Skin & Laser Institute Founding Member</p>
              </div>
            </div>

            {/* Shortcuts Map Links */}
            <div className="md:col-span-3 text-left space-y-4">
              <h4 className="text-xs uppercase font-mono tracking-widest text-[#e0533c] font-bold">Quick Shortcuts</h4>
              <ul className="space-y-2 text-xs font-sans text-slate-400 font-semibold">
                <li>
                  <button onClick={() => scrollToSection('home')} className="hover:text-white transition cursor-pointer">Back to Welcome</button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('about')} className="hover:text-white transition cursor-pointer">About Care Philosophy</button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('services')} className="hover:text-white transition cursor-pointer">Clinics & Specialties</button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('publications')} className="hover:text-white transition cursor-pointer">Scholarly Publications</button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('resources')} className="hover:text-white transition cursor-pointer">Patient Guides Archive</button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('faq')} className="hover:text-white transition cursor-pointer">Frequently Answered</button>
                </li>
              </ul>
            </div>

            {/* Contact coordinates list */}
            <div className="md:col-span-4 text-left space-y-4">
              <h4 className="text-xs uppercase font-mono tracking-widest text-[#e0533c] font-bold">Thane West Ward</h4>
              
              <p className="text-xs text-slate-400 font-sans leading-relaxed">
                104, Sopan Society B Wing, opposite ICICI Bank and Opposite Gajanan Maharaj Mandir, Ram Maruti Road, Thane (West)
              </p>
              
              <div className="space-y-1 text-xs font-mono text-slate-300">
                <p className="flex items-center gap-1.5 font-bold">
                  <Phone className="w-3.5 h-3.5 text-[#e0533c]" /> +91 98206 02428
                </p>
                <p className="flex items-center gap-1.5 font-bold">
                  <Mail className="w-3.5 h-3.5 text-[#e0533c]" /> support@thaneskincentre.com
                </p>
              </div>
            </div>

          </div>

          {/* Affiliation copyright strip */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 font-sans gap-4 text-center md:text-left">
            <p>© 2026 Thane Skin Centre. All rights reserved.</p>
            
            <p className="flex flex-wrap items-center justify-center gap-1.5">
              <span>Surgical cases referred under clinical standard guidelines to </span>
              <a 
                href="http://www.dishalaser.com/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="font-bold text-slate-300 hover:text-[#0e7490] hover:underline"
              >
                Disha Skin and Laser Institute
              </a>
            </p>
          </div>

        </div>
      </footer>

      {/* ──────────────────────────────────────
          MOBILE FIXED TOUCH ACTION BAR (MOBILE-ONLY pinned)
          ────────────────────────────────────── */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-4 py-3 flex items-center justify-between gap-3 shadow-[0_-8px_30px_rgba(15,76,76,0.08)]">
        <a 
          href="tel:9820602428"
          className="flex-1 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold font-sans rounded-xl text-center flex items-center justify-center gap-2 shadow-sm border border-slate-200"
        >
          <Phone className="w-4 h-4 text-[#e0533c]" /> Call Line
        </a>
        <button 
          onClick={() => scrollToSection('booking')}
          className="flex-[1.5] py-3 px-4 bg-[#e0533c] hover:bg-[#c8432c] text-white text-xs font-bold font-sans rounded-xl text-center flex items-center justify-center gap-1.5 shadow-md shadow-[#e0533c]/10"
        >
          <Calendar className="w-4 h-4" /> Book Appointment
        </button>
      </div>

    </div>
  );
}
