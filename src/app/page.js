"use client";

import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  GraduationCap,
  Globe,
  FileText,
  Award,
  UserCheck,
  Home,
  Briefcase,
  PlaneTakeoff,
  CheckCircle2,
  Star,
  ChevronDown,
  Trophy,
  Users,
  Building2,
  Quote,
  Play,
  ShieldCheck,
  HeartHandshake,
  Zap,
  Landmark,
  BookOpen,
  Calculator,
  ClipboardCheck,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const WHATSAPP_NUMBER = "+351963233335";
const FB_LINK = "https://www.facebook.com/share/1BzZxJYr2i/?mibextid=wwXIfr";

// Custom Facebook Icon since Lucide removed brand icons
const FacebookIcon = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

// Reusable Components
const Button = ({
  children,
  variant = "primary",
  className = "",
  href,
  onClick,
}) => {
  const baseStyle =
    "inline-flex items-center justify-center font-bold rounded-xl transition-all duration-500 ease-out px-5 py-3 md:px-6 md:py-3 transform hover:-translate-y-1 text-sm md:text-base text-center";
  const variants = {
    primary:
      "bg-gradient-to-r from-blue-700 to-indigo-700 text-white hover:shadow-[0_10px_20px_rgba(67,56,202,0.3)] border border-transparent",
    secondary:
      "bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:shadow-[0_10px_20px_rgba(245,158,11,0.3)] border border-transparent",
    outline:
      "bg-white/10 backdrop-blur-md border border-white/30 text-white hover:bg-white hover:text-blue-900 hover:shadow-xl",
    whatsapp:
      "bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:shadow-[0_10px_20px_rgba(16,185,129,0.3)]",
    ghost:
      "bg-white text-blue-700 border border-blue-100 hover:border-blue-300 hover:shadow-lg hover:bg-blue-50",
  };

  const combinedStyle = `${baseStyle} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={combinedStyle}>
        {children}
      </a>
    );
  }
  return (
    <button onClick={onClick} className={combinedStyle}>
      {children}
    </button>
  );
};

const SectionHeading = ({ title, subtitle, centered = true, dark = false }) => (
  <div
    className={`mb-12 md:mb-16 ${centered ? "text-center" : ""} relative z-10`}
  >
    <h2
      className={`text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 tracking-tight ${dark ? "text-white" : "text-gray-900"}`}
    >
      {title}
    </h2>
    {subtitle && (
      <p
        className={`text-base md:text-lg max-w-2xl ${centered ? "mx-auto" : ""} ${dark ? "text-blue-200" : "text-gray-500"}`}
      >
        {subtitle}
      </p>
    )}
    <div
      className={`h-1.5 w-20 md:w-24 bg-gradient-to-r from-amber-400 to-orange-500 mt-5 md:mt-6 ${centered ? "mx-auto" : ""} rounded-full`}
    ></div>
  </div>
);

// Main Sections
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Destinations", href: "#destinations" },
    { name: "Process", href: "#process" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? "bg-white/90 backdrop-blur-lg shadow-[0_4px_30px_rgba(0,0,0,0.05)] py-3" : "bg-transparent py-4 md:py-5"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <a href="#home" className="flex items-center gap-2 md:gap-3 group">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-800 text-white p-2 md:p-2.5 rounded-xl shadow-lg shadow-blue-900/20 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                <Globe size={24} className="md:w-7 md:h-7" />
              </div>
              <div className="flex flex-col">
                <span
                  className={`text-xl md:text-2xl font-black leading-none tracking-tight ${isScrolled || isOpen ? "text-gray-900" : "text-white"}`}
                >
                  StudyBridge
                </span>
                <span className="text-[10px] md:text-xs font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-orange-500 tracking-wide">
                  TRAVLE WORLD
                </span>
              </div>
            </a>
          </div>

          <div className="hidden lg:flex items-center space-x-8 bg-white/10 backdrop-blur-md px-8 py-3 rounded-full border border-white/20 shadow-inner">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-semibold hover:text-amber-400 transition-colors ${isScrolled ? "text-gray-700" : "text-gray-100"}`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center">
            <Button
              variant="secondary"
              href="#contact"
              className="py-2.5 px-6 text-sm"
            >
              Free Consultation
            </Button>
          </div>

          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${isScrolled || isOpen ? "text-gray-900" : "text-white"} p-2`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl shadow-2xl border-t border-gray-100/50 transition-all">
          <div className="px-6 pt-4 pb-8 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-lg font-bold text-gray-800 hover:text-blue-600 hover:bg-blue-50/50 rounded-xl transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-6">
              <Button
                variant="secondary"
                href="#contact"
                className="w-full py-4 text-lg"
                onClick={() => setIsOpen(false)}
              >
                Book Free Consultation
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section
      id="home"
      className="relative pt-32 pb-24 md:pt-48 md:pb-48 overflow-hidden bg-[#020817]"
    >
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop"
          alt="Students studying abroad"
          className="w-full h-full object-cover opacity-20 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020817]/90 via-blue-950/80 to-[#020817]"></div>
      </div>

      {/* Glowing Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-600/30 rounded-full blur-[80px] md:blur-[120px] mix-blend-screen pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-amber-500/20 rounded-full blur-[80px] md:blur-[100px] mix-blend-screen pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 text-center md:text-left mt-8 md:mt-0">
            <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-xl text-amber-300 font-semibold px-4 py-2 md:px-5 md:py-2.5 rounded-full mb-6 md:mb-8 border border-white/10 shadow-[0_0_30px_rgba(245,158,11,0.15)] mx-auto md:mx-0">
              <span className="relative flex h-2.5 w-2.5 md:h-3 md:w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 md:h-3 md:w-3 bg-amber-500"></span>
              </span>
              <span className="tracking-wide text-xs md:text-sm uppercase">
                Admissions Open Now
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6 md:mb-8 tracking-tight">
              Design Your Future. <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-400 to-pink-500 animate-pulse">
                Study Worldwide.
              </span>
            </h1>

            <p className="text-lg md:text-xl lg:text-2xl text-blue-100/80 mb-8 md:mb-10 leading-relaxed font-light max-w-2xl mx-auto md:mx-0">
              Expert guidance for country selection, university admission,
              visas, and scholarships. Your bridge to a global career starts
              here.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button
                variant="secondary"
                href="#contact"
                className="py-4 px-8 text-white w-full sm:w-auto"
              >
                Start Your Journey{" "}
                <ArrowRight size={20} className="ml-2 hidden sm:block" />
              </Button>
              <Button
                variant="outline"
                href={`https://www.youtube.com/`}
                className="py-4 px-8 group w-full sm:w-auto"
              >
                <Play
                  size={20}
                  className="mr-2 group-hover:text-amber-400 transition-colors"
                />{" "}
                Watch Our Story
              </Button>
            </div>

            <div className="mt-10 md:mt-14 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 md:gap-6 bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl w-max mx-auto md:mx-0">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-[#020817] object-cover"
                    src={`https://i.pravatar.cc/100?img=${i + 10}`}
                    alt="Student"
                  />
                ))}
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-[#020817] bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white font-bold text-xs md:text-sm z-10">
                  +2k
                </div>
              </div>
              <div className="text-white text-center sm:text-left pr-0 sm:pr-4">
                <div className="flex items-center justify-center sm:justify-start text-amber-400 mb-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-[14px] h-[14px] md:w-4 md:h-4"
                      fill="currentColor"
                    />
                  ))}
                  <span className="text-white font-bold ml-1.5 md:ml-2 text-sm md:text-base">
                    4.9/5
                  </span>
                </div>
                <p className="text-xs md:text-sm text-blue-200/70 font-medium">
                  Trusted by global students
                </p>
              </div>
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-5 relative h-full min-h-[600px]">
            {/* Floating UI Cards */}
            <div className="absolute top-20 right-0 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex items-center gap-5 animate-[bounce_4s_ease-in-out_infinite] z-20 hover:scale-105 transition-transform cursor-default group">
              <div className="bg-gradient-to-br from-emerald-400 to-green-600 p-4 rounded-2xl text-white shadow-lg shadow-green-500/30 group-hover:rotate-12 transition-transform">
                <CheckCircle2 size={36} />
              </div>
              <div>
                <p className="text-white font-extrabold text-4xl tracking-tight">
                  98.5%
                </p>
                <p className="text-blue-200 font-medium text-sm uppercase tracking-wider">
                  Visa Success
                </p>
              </div>
            </div>

            <div className="absolute bottom-32 left-0 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex items-center gap-5 animate-[bounce_5s_ease-in-out_infinite] z-20 hover:scale-105 transition-transform cursor-default group delay-75">
              <div className="bg-gradient-to-br from-amber-400 to-orange-600 p-4 rounded-2xl text-white shadow-lg shadow-orange-500/30 group-hover:-rotate-12 transition-transform">
                <Building2 size={36} />
              </div>
              <div>
                <p className="text-white font-extrabold text-4xl tracking-tight">
                  500+
                </p>
                <p className="text-blue-200 font-medium text-sm uppercase tracking-wider">
                  Global Unis
                </p>
              </div>
            </div>

            {/* Decorative Background for Floating elements */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-transparent rounded-[40px] border border-white/5 transform rotate-6 scale-90 backdrop-blur-sm mt-10"></div>
            <img
              src="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=800&auto=format&fit=crop"
              alt="Happy Student"
              className="absolute inset-0 w-full h-full object-cover rounded-[40px] shadow-2xl scale-90 mt-10 grayscale-[20%] hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    {
      icon: <Users size={28} className="md:w-8 md:h-8" />,
      value: "5,000+",
      label: "Counseled",
    },
    {
      icon: <Building2 size={28} className="md:w-8 md:h-8" />,
      value: "500+",
      label: "Universities",
    },
    {
      icon: <Trophy size={28} className="md:w-8 md:h-8" />,
      value: "$2M+",
      label: "Scholarships",
    },
    {
      icon: <Globe size={28} className="md:w-8 md:h-8" />,
      value: "15+",
      label: "Destinations",
    },
  ];

  return (
    <section className="relative z-30 -mt-12 md:-mt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-white/90 backdrop-blur-2xl rounded-2xl md:rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] md:shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white overflow-hidden p-1.5 md:p-2">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-2 lg:gap-y-0 divide-x-0 md:divide-x divide-gray-100 bg-white rounded-xl md:rounded-2xl">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-4 md:p-8 text-center hover:bg-gradient-to-b from-transparent to-blue-50/50 transition-colors duration-500 group relative overflow-hidden border-b md:border-b-0 border-gray-50 lg:border-none"
            >
              <div className="absolute top-0 right-0 -mr-4 -mt-4 w-16 h-16 md:w-24 md:h-24 bg-blue-100 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative flex justify-center text-blue-600 mb-2 md:mb-4 group-hover:-translate-y-1 transition-transform duration-300 drop-shadow-sm">
                {stat.icon}
              </div>
              <h4 className="relative text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-0.5 md:mb-1">
                {stat.value}
              </h4>
              <p className="relative text-[10px] sm:text-xs md:text-sm font-bold text-gray-400 uppercase tracking-wider md:tracking-widest">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => (
  <section
    id="about"
    className="py-16 md:py-24 bg-white relative overflow-hidden"
  >
    <div className="absolute top-0 left-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-amber-50 rounded-full blur-[80px] md:blur-[100px] -z-10 opacity-60 translate-x-[-50%] translate-y-[-50%]"></div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="relative order-2 lg:order-1 mt-8 lg:mt-0">
          <div className="rounded-2xl md:rounded-3xl overflow-hidden shadow-[0_15px_30px_rgba(0,0,0,0.1)] relative z-10 group">
            <div className="absolute inset-0 bg-blue-900/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
            <img
              src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1000&auto=format&fit=crop"
              alt="Counseling session"
              className="w-full h-[350px] sm:h-[450px] md:h-[550px] object-cover transform group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          {/* Decorative Elements */}
          <div className="absolute -bottom-6 -right-6 md:-bottom-10 md:-right-10 bg-gradient-to-br from-amber-400 to-orange-500 p-6 md:p-10 rounded-[20px] md:rounded-[30px] shadow-2xl z-20 hover:-translate-y-2 transition-transform">
            <h3 className="text-3xl md:text-5xl font-black text-white mb-1">
              10+
            </h3>
            <p className="text-amber-100 font-bold uppercase tracking-wider text-xs md:text-sm">
              Years of
              <br />
              Experience
            </p>
          </div>
          <div className="absolute -top-4 -left-4 md:-top-6 md:-left-6 w-24 h-24 md:w-32 md:h-32 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] -z-10"></div>
        </div>
        <div className="order-1 lg:order-2">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-blue-50 text-blue-700 font-bold tracking-wide text-xs md:text-sm mb-4 md:mb-6 border border-blue-100">
            <Sparkles size={14} className="md:w-4 md:h-4" /> WHO WE ARE
          </div>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 md:mb-6 leading-tight">
            Empowering Students to Achieve{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600">
              Global Dreams
            </span>
          </h3>
          <p className="text-gray-600 mb-6 md:mb-8 text-base md:text-lg leading-relaxed">
            At <strong>StudyBridge Travle World</strong>, we believe education
            has no boundaries. Our mission is to simplify the complex study
            abroad process, providing transparent, reliable, and tailored
            guidance to ambitious students worldwide.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mb-8 md:mb-10">
            {[
              "1-on-1 Career Counseling",
              "Direct Uni Partnerships",
              "End-to-End Visa Support",
              "High Scholarship Success",
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 bg-gray-50 p-3 md:p-4 rounded-xl md:rounded-2xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50/50 transition-colors"
              >
                <div className="bg-white p-1.5 md:p-2 rounded-lg md:rounded-xl shadow-sm text-green-500">
                  <CheckCircle2 size={18} className="md:w-5 md:h-5" />
                </div>
                <span className="text-gray-800 font-semibold text-sm md:text-base">
                  {item}
                </span>
              </div>
            ))}
          </div>
          <Button
            variant="ghost"
            href="#contact"
            className="w-full sm:w-auto text-sm md:text-lg"
          >
            Speak with an Expert <ArrowRight size={18} className="ml-2" />
          </Button>
        </div>
      </div>
    </div>
  </section>
);

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: <ShieldCheck size={32} className="md:w-9 md:h-9" />,
      title: "100% Transparent",
      desc: "No hidden fees, unbiased university recommendations tailored just for you.",
    },
    {
      icon: <HeartHandshake size={32} className="md:w-9 md:h-9" />,
      title: "End-to-End Support",
      desc: "From your first counseling session to post-arrival settlement and beyond.",
    },
    {
      icon: <Award size={32} className="md:w-9 md:h-9" />,
      title: "High Success Rate",
      desc: "98.5% visa success and top scholarship grants for our driven students.",
    },
    {
      icon: <Zap size={32} className="md:w-9 md:h-9" />,
      title: "Fast Processing",
      desc: "Priority applications via our direct university tie-ups globally.",
    },
  ];

  return (
    <section className="py-16 md:py-24 relative overflow-hidden bg-[#0a192f]">
      {/* Background styling */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
      <div className="absolute top-0 right-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-blue-900/40 rounded-full blur-[80px] md:blur-[120px] -z-10"></div>
      <div className="absolute bottom-0 left-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-indigo-900/40 rounded-full blur-[80px] md:blur-[120px] -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Why Choose StudyBridge?"
          subtitle="We don't just process applications; we architect global careers."
          dark={true}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {reasons.map((reason, idx) => (
            <div
              key={idx}
              className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 md:p-8 rounded-[24px] md:rounded-[32px] hover:bg-white/10 transition-all duration-500 group relative overflow-hidden text-center hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative z-10">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 text-amber-400 rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-5 md:mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 border border-white/5 shadow-inner">
                  {reason.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-white">
                  {reason.title}
                </h3>
                <p className="text-sm md:text-base text-blue-200/70 leading-relaxed">
                  {reason.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const servicesList = [
    {
      icon: <Briefcase />,
      title: "Career Counseling",
      desc: "Expert guidance to choose the right career path based on your profile and market trends.",
    },
    {
      icon: <Globe />,
      title: "Country & Uni Selection",
      desc: "We help you select the best destination and university that aligns with your budget and goals.",
    },
    {
      icon: <FileText />,
      title: "Application & SOP Support",
      desc: "Complete assistance in drafting winning SOPs, CVs, and handling complex applications.",
    },
    {
      icon: <Award />,
      title: "Scholarship Guidance",
      desc: "Maximize your chances of securing partial or full scholarships with our expert insights.",
    },
    {
      icon: <UserCheck />,
      title: "Visa Processing",
      desc: "High success rate in visa approvals with thorough documentation and interview prep.",
    },
    {
      icon: <Home />,
      title: "Pre-Departure & Accomm.",
      desc: "We ensure you are ready to fly with accommodation arrangements and travel briefings.",
    },
  ];

  return (
    <section id="services" className="py-16 md:py-24 bg-gray-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title="Our Premium Services"
          subtitle="From your first consultation to your first day at the university, we are with you at every step of your journey."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {servicesList.map((service, idx) => (
            <div
              key={idx}
              className="bg-white p-6 md:p-10 rounded-[24px] md:rounded-[32px] shadow-[0_5px_15px_rgba(0,0,0,0.03)] border border-gray-100 hover:shadow-[0_15px_30px_rgba(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-blue-50 rounded-bl-[80px] md:rounded-bl-[100px] -z-10 group-hover:bg-amber-50 transition-colors duration-500"></div>

              <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-blue-50 to-indigo-50 text-blue-700 rounded-xl md:rounded-2xl flex items-center justify-center mb-6 md:mb-8 group-hover:from-amber-400 group-hover:to-orange-500 group-hover:text-white transition-all duration-500 shadow-sm">
                {React.cloneElement(service.icon, {
                  size: 28,
                  className: "md:w-8 md:h-8",
                })}
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4 group-hover:text-blue-700 transition-colors">
                {service.title}
              </h3>
              <p className="text-sm md:text-base text-gray-500 leading-relaxed mb-6 md:mb-8">
                {service.desc}
              </p>

              <a
                href="#contact"
                className="inline-flex items-center text-sm md:text-base text-blue-700 font-bold group-hover:text-amber-500 transition-colors tracking-wide"
              >
                Learn more{" "}
                <ArrowRight
                  size={16}
                  className="ml-1.5 md:ml-2 transform group-hover:translate-x-1 transition-transform"
                />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CoursesPrograms = () => {
  const programs = [
    {
      icon: <BookOpen />,
      name: "Business & Management",
      count: "1,200+ Courses",
      color: "from-blue-500 to-indigo-600",
    },
    {
      icon: <PlaneTakeoff />,
      name: "Engineering & IT",
      count: "850+ Courses",
      color: "from-emerald-400 to-green-600",
    },
    {
      icon: <HeartHandshake />,
      name: "Healthcare & Medicine",
      count: "600+ Courses",
      color: "from-pink-500 to-rose-600",
    },
    {
      icon: <Building2 />,
      name: "Architecture & Design",
      count: "400+ Courses",
      color: "from-amber-400 to-orange-500",
    },
  ];
  return (
    <section className="py-16 md:py-24 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Popular Study Areas"
          subtitle="Discover tailored academic programs matching your career aspirations."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {programs.map((prog, idx) => (
            <div
              key={idx}
              className="relative p-6 md:p-8 rounded-2xl md:rounded-3xl overflow-hidden group cursor-pointer border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${prog.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              ></div>

              <div className="relative z-10 flex flex-col items-center text-center">
                <div
                  className={`text-blue-600 mb-4 md:mb-6 group-hover:text-white transition-colors duration-500 p-3 md:p-4 bg-gray-50 rounded-xl md:rounded-2xl group-hover:bg-white/20 backdrop-blur-sm`}
                >
                  {React.cloneElement(prog.icon, {
                    size: 36,
                    strokeWidth: 1.5,
                    className: "md:w-12 md:h-12",
                  })}
                </div>
                <h3 className="text-lg md:text-xl font-bold mb-1 md:mb-2 text-gray-900 group-hover:text-white transition-colors">
                  {prog.name}
                </h3>
                <p className="text-xs md:text-sm font-semibold text-gray-400 group-hover:text-white/80 transition-colors uppercase tracking-widest">
                  {prog.count}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Destinations = () => {
  const countries = [
    {
      name: "United Kingdom",
      image:
        "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=800&auto=format&fit=crop",
      topCourses: "Business, Engineering",
      perk: "2-Year PSW Available",
      unis: "100+ Unis",
    },
    {
      name: "USA",
      image:
        "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=800&auto=format&fit=crop",
      topCourses: "IT, Data Science",
      perk: "Up to 3-Year OPT",
      unis: "300+ Unis",
    },
    {
      name: "Canada",
      image:
        "https://images.unsplash.com/photo-1550596334-7bb40a71b6bc?q=80&w=800&auto=format&fit=crop",
      topCourses: "Healthcare, Tech",
      perk: "PR Pathway Options",
      unis: "80+ Unis",
    },
    {
      name: "Australia",
      image:
        "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?q=80&w=800&auto=format&fit=crop",
      topCourses: "Accounting, Nursing",
      perk: "High Minimum Wage",
      unis: "40+ Unis",
    },
    {
      name: "Germany",
      image:
        "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=800&auto=format&fit=crop",
      topCourses: "Engineering, Auto",
      perk: "Low/No Tuition Fees",
      unis: "50+ Public Unis",
    },
    {
      name: "Sweden",
      image:
        "https://images.unsplash.com/photo-1509356843151-3e7d96241e11?q=80&w=800&auto=format&fit=crop",
      topCourses: "Innovation, Design",
      perk: "No Language Barrier",
      unis: "30+ Unis",
    },
    {
      name: "Denmark",
      image:
        "https://images.unsplash.com/photo-1513622470522-26c311512fb4?q=80&w=800&auto=format&fit=crop",
      topCourses: "Green Energy",
      perk: "High Quality of Life",
      unis: "25+ Unis",
    },
    {
      name: "Netherlands",
      image:
        "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?q=80&w=800&auto=format&fit=crop",
      topCourses: "Agriculture, Business",
      perk: "1-Yr Orientation Visa",
      unis: "40+ Unis",
    },
  ];

  return (
    <section id="destinations" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Top Global Destinations"
          subtitle="Explore world-class education systems and choose the perfect country for your global career."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {countries.map((country, idx) => (
            <div
              key={idx}
              className="group relative rounded-[24px] md:rounded-[32px] overflow-hidden shadow-sm hover:shadow-[0_15px_30px_rgba(0,0,0,0.15)] transition-all duration-500 h-[320px] md:h-[420px] bg-white cursor-pointer"
            >
              <img
                src={country.image}
                alt={country.name}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
              />

              {/* Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/20 to-gray-950 opacity-90 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Top Badge */}
              <div className="absolute top-4 right-4 md:top-5 md:right-5 bg-white/20 backdrop-blur-md border border-white/30 text-white text-[10px] md:text-xs font-bold px-3 py-1 md:px-4 md:py-1.5 rounded-full flex items-center shadow-lg transform -translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <Landmark
                  size={12}
                  className="mr-1 md:mr-1.5 md:w-3.5 md:h-3.5"
                />{" "}
                {country.unis}
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 w-full p-5 md:p-8 text-white flex flex-col justify-end h-full">
                <h3 className="text-2xl md:text-3xl font-extrabold mb-1 md:mb-2 transform group-hover:-translate-y-2 transition-transform duration-500">
                  {country.name}
                </h3>

                {/* Expanding Info section */}
                <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500 ease-in-out">
                  <div className="overflow-hidden">
                    <div className="flex flex-col gap-2 md:gap-3 mb-4 md:mb-6 mt-1 md:mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      <div className="flex items-center text-xs md:text-sm bg-white/10 backdrop-blur-md px-3 py-2 md:px-4 md:py-2.5 rounded-lg md:rounded-xl border border-white/10">
                        <GraduationCap
                          size={16}
                          className="mr-2 md:mr-3 text-amber-400 md:w-4 md:h-4"
                        />
                        <span className="font-medium truncate">
                          {country.topCourses}
                        </span>
                      </div>
                      <div className="flex items-center text-xs md:text-sm bg-gradient-to-r from-amber-500/20 to-orange-500/20 backdrop-blur-md px-3 py-2 md:px-4 md:py-2.5 rounded-lg md:rounded-xl border border-amber-500/30">
                        <Briefcase
                          size={16}
                          className="mr-2 md:mr-3 text-amber-400 md:w-4 md:h-4"
                        />
                        <span className="font-medium text-amber-50 truncate">
                          {country.perk}
                        </span>
                      </div>
                    </div>
                    <Button
                      variant="primary"
                      className="w-full py-2.5 md:py-3.5 text-xs md:text-sm shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200"
                      href="#contact"
                    >
                      Explore Options
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ScholarshipVisa = () => (
  <section className="py-16 md:py-24 bg-gray-50 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10">
        {/* Scholarship Card */}
        <div className="bg-white p-8 md:p-12 rounded-[24px] md:rounded-[40px] shadow-xl shadow-gray-200/50 border border-gray-100 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500">
          <div className="absolute top-0 right-0 p-6 md:p-10 opacity-[0.03] group-hover:scale-125 group-hover:opacity-[0.05] transition-all duration-700 transform origin-top-right">
            <Award size={140} className="md:w-[200px] md:h-[200px]" />
          </div>
          <div className="bg-gradient-to-br from-amber-100 to-orange-100 text-orange-600 p-3 md:p-4 rounded-xl md:rounded-2xl inline-block mb-6 md:mb-8 shadow-inner">
            <Award size={32} className="md:w-10 md:h-10" />
          </div>
          <h3 className="text-2xl md:text-4xl font-extrabold text-gray-900 mb-4 md:mb-6 tracking-tight">
            Scholarship Guidance
          </h3>
          <p className="text-sm md:text-lg text-gray-600 mb-6 md:mb-8 leading-relaxed">
            Studying abroad doesn't have to break the bank. We help eligible
            students secure merit-based, need-based, and government
            scholarships.
          </p>
          <ul className="space-y-3 md:space-y-4 mb-8 md:mb-10">
            {[
              "Profile evaluation for eligibility",
              "Assistance with essays & SOPs",
              "Up to 100% tuition waivers secured",
            ].map((li, i) => (
              <li
                key={i}
                className="flex items-center text-sm md:text-base text-gray-700 font-medium"
              >
                <div className="bg-green-100 p-1 rounded-full mr-2 md:mr-3 text-green-600">
                  <CheckCircle2 size={16} className="md:w-[18px] md:h-[18px]" />
                </div>{" "}
                {li}
              </li>
            ))}
          </ul>
          <Button variant="ghost" className="w-full sm:w-auto" href="#contact">
            Explore Scholarships
          </Button>
        </div>

        {/* Visa Card */}
        <div className="bg-gradient-to-br from-[#0a192f] to-blue-900 p-8 md:p-12 rounded-[24px] md:rounded-[40px] shadow-2xl shadow-blue-900/20 text-white relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500">
          <div className="absolute top-0 right-0 p-6 md:p-10 opacity-10 group-hover:scale-125 group-hover:opacity-20 transition-all duration-700 transform origin-top-right">
            <PlaneTakeoff size={140} className="md:w-[200px] md:h-[200px]" />
          </div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>

          <div className="bg-white/10 backdrop-blur-md text-amber-400 p-3 md:p-4 rounded-xl md:rounded-2xl inline-block mb-6 md:mb-8 border border-white/10">
            <ClipboardCheck size={32} className="md:w-10 md:h-10" />
          </div>
          <h3 className="text-2xl md:text-4xl font-extrabold mb-4 md:mb-6 text-white tracking-tight relative z-10">
            Visa Assistance
          </h3>
          <p className="text-sm md:text-lg text-blue-100 mb-6 md:mb-8 leading-relaxed relative z-10">
            Our 98.5% visa success rate speaks for itself. We provide meticulous
            guidance for your student visa application to ensure approval.
          </p>
          <ul className="space-y-3 md:space-y-4 mb-8 md:mb-10 relative z-10">
            {[
              "Complete document verification",
              "Financial documentation support",
              "Mock visa interview prep",
            ].map((li, i) => (
              <li
                key={i}
                className="flex items-center text-sm md:text-base text-blue-50 font-medium"
              >
                <div className="bg-amber-400/20 p-1 rounded-full mr-2 md:mr-3 text-amber-400">
                  <CheckCircle2 size={16} className="md:w-[18px] md:h-[18px]" />
                </div>{" "}
                {li}
              </li>
            ))}
          </ul>
          <Button
            variant="secondary"
            className="w-full sm:w-auto relative z-10"
            href="#contact"
          >
            Get Visa Help
          </Button>
        </div>
      </div>
    </div>
  </section>
);

const Process = () => {
  const steps = [
    {
      num: "1",
      title: "Free Consultation",
      desc: "Discuss goals & academics.",
    },
    { num: "2", title: "Profile Match", desc: "Find the best universities." },
    { num: "3", title: "Applications", desc: "Submit error-free forms." },
    { num: "4", title: "Offer Letter", desc: "Receive your admit." },
    { num: "5", title: "Visa Process", desc: "File and prep for interviews." },
    { num: "6", title: "Fly Abroad", desc: "Travel & accommodation sorted." },
  ];

  return (
    <section id="process" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Your Roadmap to Success"
          subtitle="A transparent, step-by-step process making your study abroad dream a reality."
        />

        <div className="relative mt-10 md:mt-16 max-w-5xl mx-auto">
          {/* Connector Line (Desktop only) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1.5 bg-gray-100 -translate-y-1/2 rounded-full z-0">
            <div className="h-full bg-gradient-to-r from-blue-600 to-amber-500 w-full rounded-full opacity-50"></div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 md:gap-4 relative z-10">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="relative flex flex-col items-center text-center group cursor-default"
              >
                <div className="w-12 h-12 md:w-16 md:h-16 bg-white border-4 border-gray-100 text-gray-400 rounded-full flex items-center justify-center text-xl md:text-2xl font-black mb-3 md:mb-6 group-hover:border-amber-500 group-hover:text-amber-500 group-hover:scale-110 transition-all duration-300 shadow-sm z-10 relative bg-clip-padding">
                  {step.num}
                  <div className="absolute inset-0 bg-amber-500 rounded-full blur opacity-0 group-hover:opacity-40 transition-opacity"></div>
                </div>
                <h3 className="text-base md:text-lg font-bold mb-1 md:mb-2 text-gray-900">
                  {step.title}
                </h3>
                <p className="text-xs md:text-sm text-gray-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 md:mt-20 text-center">
          <Button
            variant="primary"
            href="#contact"
            className="w-full sm:w-auto px-10 py-4 text-base md:text-lg shadow-[0_10px_30px_rgba(29,78,216,0.3)]"
          >
            Start Your Application
          </Button>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Sarah Ahmed",
      course: "MSc Data Science",
      uni: "University of Manchester, UK",
      text: "StudyBridge made my UK dream come true. Their visa guidance was flawless and they helped me secure a 20% scholarship!",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop",
    },
    {
      name: "Rahul Sharma",
      course: "MBA",
      uni: "Toronto Metropolitan University, Canada",
      text: "From SOP writing to finding accommodation, the counselors were incredibly supportive at every single step of my journey.",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    },
    {
      name: "Fatima Ali",
      course: "BSc Computer Science",
      uni: "University of Melbourne, Australia",
      text: "I was confused about which country to pick. Their profile evaluation was spot on and I'm now studying at my dream university.",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[400px] md:w-[800px] h-[400px] md:h-[800px] bg-blue-50/50 rounded-full blur-[80px] md:blur-[100px] -z-10 translate-x-[30%] -translate-y-[30%]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Student Success Stories"
          subtitle="Don't just take our word for it. Hear from the students we've helped place in top universities globally."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 relative z-10">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              className="bg-white border border-gray-100 p-8 md:p-10 rounded-[24px] md:rounded-[32px] shadow-lg shadow-gray-200/50 hover:shadow-2xl hover:shadow-gray-300/50 transition-all duration-500 relative group hover:-translate-y-2"
            >
              <Quote
                size={40}
                className="text-gray-100 absolute top-6 right-6 md:top-8 md:right-8 group-hover:text-blue-50 transition-colors duration-500 md:w-[60px] md:h-[60px]"
              />

              <div className="relative z-10">
                <div className="flex items-center gap-4 md:gap-5 mb-6 md:mb-8">
                  <div className="relative">
                    <img
                      src={review.image}
                      alt={review.name}
                      className="w-14 h-14 md:w-16 md:h-16 rounded-full object-cover border-2 border-white shadow-md relative z-10"
                    />
                    <div className="absolute inset-0 rounded-full bg-amber-400 blur-[6px] opacity-50 -z-10 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-gray-900 text-base md:text-lg">
                      {review.name}
                    </h4>
                    <div className="flex text-amber-400 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={12}
                          className="md:w-[14px] md:h-[14px]"
                          fill="currentColor"
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-sm md:text-base text-gray-600 italic mb-6 md:mb-8 leading-relaxed font-medium">
                  "{review.text}"
                </p>
                <div className="pt-5 md:pt-6 border-t border-gray-100">
                  <p className="text-xs md:text-sm font-bold text-blue-700">
                    {review.course}
                  </p>
                  <p className="text-[10px] md:text-xs font-semibold text-gray-500 flex items-center mt-1.5 md:mt-2 uppercase tracking-wide">
                    <MapPin
                      size={12}
                      className="mr-1 md:mr-1.5 text-amber-500 md:w-3.5 md:h-3.5"
                    />{" "}
                    {review.uni}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const galleryItems = [
    {
      img: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800&auto=format&fit=crop",
      title: "World-Class Campuses",
      tag: "Infrastructure",
      className: "col-span-2 md:col-span-2 row-span-2",
    },
    {
      img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop",
      title: "Vibrant Student Life",
      tag: "Community",
      className: "col-span-2 md:col-span-2 row-span-1",
    },
    {
      img: "https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Library & Research",
      tag: "Academics",
      className: "col-span-1 md:col-span-1 row-span-1",
    },
    {
      img: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=800&auto=format&fit=crop",
      title: "Global Networking",
      tag: "Career",
      className: "col-span-1 md:col-span-1 row-span-1",
    },
    {
      img: "https://images.unsplash.com/photo-1623632306901-e509641e7191?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Your Journey Starts Here",
      tag: "Graduation",
      className: "col-span-2 md:col-span-4 row-span-1",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-[#020817] relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[800px] h-[300px] md:h-[800px] bg-blue-600/20 rounded-full blur-[80px] md:blur-[120px] -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title="Campus Life & Gallery"
          subtitle="Glimpses of international campuses and our successful students abroad."
          dark={true}
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[160px] md:auto-rows-[240px]">
          {galleryItems.map((item, idx) => (
            <div
              key={idx}
              className={`rounded-[20px] md:rounded-[32px] overflow-hidden shadow-2xl group relative cursor-pointer ${item.className} border border-white/5 hover:border-amber-400/50 transition-colors duration-500`}
            >
              <div className="absolute inset-0 bg-blue-900/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#020817] via-[#020817]/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500 z-10"></div>

              {idx === 1 && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 bg-white/20 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-110 z-20">
                  <Play
                    size={24}
                    className="ml-1 md:w-8 md:h-8"
                    fill="currentColor"
                  />
                </div>
              )}

              <div className="absolute bottom-0 left-0 w-full p-5 md:p-8 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 z-20">
                <div className="bg-amber-500 text-white text-[9px] md:text-[11px] font-bold px-3 py-1 rounded-full w-max mb-2 md:mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 uppercase tracking-widest shadow-lg">
                  {item.tag}
                </div>
                <h3 className="text-xl md:text-3xl font-extrabold text-white leading-tight drop-shadow-lg">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 md:mt-16 text-center">
          <Button
            variant="outline"
            className="px-8 py-3 text-sm md:text-base border-white/20 text-white hover:bg-white hover:text-gray-900 group"
          >
            View Full Gallery{" "}
            <ArrowRight
              size={16}
              className="ml-2 group-hover:translate-x-1 transition-transform"
            />
          </Button>
        </div>
      </div>
    </section>
  );
};

const Team = () => {
  const team = [
    {
      name: "Yeasin Riad",
      role: "Head of Admissions",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop",
    },
    {
      name: "Maria Gonzalez",
      role: "Senior Visa Consultant",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop",
    },
    {
      name: "David Chen",
      role: "Career Counselor",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop",
    },
  ];
  return (
    <section className="py-16 md:py-24 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Meet Our Expert Counselors"
          subtitle="Certified professionals with years of experience in international education."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 md:gap-12 max-w-5xl mx-auto">
          {team.map((member, idx) => (
            <div key={idx} className="text-center group">
              <div className="relative w-36 h-36 md:w-48 md:h-48 mx-auto mb-5 md:mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-amber-400 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-110"></div>
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-xl relative z-10">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </div>
              <h4 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-1">
                {member.name}
              </h4>
              <p className="text-xs md:text-sm text-blue-600 font-bold uppercase tracking-wider">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const faqs = [
    {
      q: "Which country is best for study abroad?",
      a: "The 'best' country depends on your chosen course, budget, career goals, and preference for post-study work rights. Popular choices are the UK, USA, Canada, and Australia.",
    },
    {
      q: "Do you assist with scholarships?",
      a: "Yes, we evaluate your academic profile and guide you in applying for university-specific, government, and private scholarships to reduce your financial burden.",
    },
    {
      q: "What documents are required for application?",
      a: "Generally, you need your academic transcripts, English proficiency test scores (IELTS/PTE), a Statement of Purpose (SOP), Letters of Recommendation (LORs), and an updated CV.",
    },
    {
      q: "How long does the application process take?",
      a: "The timeline varies by country and university, but typically it takes 4 to 8 weeks to receive an offer letter after applying.",
    },
  ];

  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Frequently Asked Questions" />
        <div className="space-y-3 md:space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[20px] md:rounded-[24px] shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => setOpenIdx(openIdx === idx ? -1 : idx)}
                className="w-full px-5 py-4 md:px-8 md:py-6 text-left flex justify-between items-center focus:outline-none"
              >
                <span className="font-bold text-gray-900 text-base md:text-lg pr-4">
                  {faq.q}
                </span>
                <div
                  className={`flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${openIdx === idx ? "bg-amber-100 text-amber-600" : "bg-gray-50 text-gray-400"}`}
                >
                  <ChevronDown
                    size={18}
                    className={`transition-transform duration-300 md:w-6 md:h-6 ${openIdx === idx ? "transform rotate-180" : ""}`}
                  />
                </div>
              </button>
              <div
                className={`px-5 md:px-8 overflow-hidden transition-all duration-300 ${openIdx === idx ? "max-h-56 pb-5 md:pb-6 opacity-100" : "max-h-0 opacity-0"}`}
              >
                <p className="text-sm md:text-base text-gray-600 leading-relaxed font-medium">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BlogNews = () => {
  const posts = [
    {
      title: "Top 5 Countries for Masters in Data Science 2025",
      date: "Oct 12, 2024",
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=400&auto=format&fit=crop",
    },
    {
      title: "UK Post-Study Work Visa Updates You Need to Know",
      date: "Oct 08, 2024",
      img: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=400&auto=format&fit=crop",
    },
    {
      title: "How to write a winning SOP for Ivy League Universities",
      date: "Sep 28, 2024",
      img: "https://images.unsplash.com/photo-1455390582262-044cdead2708?q=80&w=400&auto=format&fit=crop",
    },
  ];
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-10 md:mb-16">
          <div className="text-center md:text-left mb-6 md:mb-0">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-3 md:mb-4 tracking-tight">
              Latest Resources
            </h2>
            <div className="h-1.5 w-20 md:w-24 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full mx-auto md:mx-0 mt-4 md:mt-6"></div>
          </div>
          <Button variant="ghost" className="hidden md:flex">
            View All Posts
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {posts.map((post, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[24px] md:rounded-[32px] overflow-hidden shadow-sm border border-gray-100 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-500 group cursor-pointer hover:-translate-y-2"
            >
              <div className="h-48 md:h-56 overflow-hidden relative">
                <div className="absolute inset-0 bg-gray-900/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                <img
                  src={post.img}
                  alt={post.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-6 md:p-8">
                <p className="text-[10px] md:text-xs font-bold text-amber-500 uppercase tracking-widest mb-2 md:mb-3">
                  {post.date}
                </p>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4 md:mb-6 line-clamp-2 group-hover:text-blue-700 transition-colors">
                  {post.title}
                </h3>
                <span className="text-sm md:text-base text-blue-700 font-bold flex items-center group-hover:text-amber-500 transition-colors">
                  Read Article{" "}
                  <ArrowRight
                    size={16}
                    className="ml-1.5 md:ml-2 transform group-hover:translate-x-1 transition-transform md:w-[18px] md:h-[18px]"
                  />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTAStrip = () => (
  <section className="relative py-20 md:py-32 bg-[#020817] overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img
        src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2000&auto=format&fit=crop"
        alt="Background"
        className="w-full h-full object-cover opacity-20 mix-blend-overlay"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-indigo-900/90 mix-blend-multiply"></div>
    </div>
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] md:w-[800px] h-[400px] md:h-[800px] bg-amber-500/20 rounded-full blur-[80px] md:blur-[120px] pointer-events-none"></div>

    <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
      <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6 md:mb-8 tracking-tight">
        Ready to Step Towards Your <br className="hidden md:block" />{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
          Global Career?
        </span>
      </h2>
      <p className="text-lg sm:text-xl md:text-2xl text-blue-100 mb-8 md:mb-12 font-light">
        Join thousands of successful students who trusted StudyBridge for their
        study abroad journey.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6">
        <Button
          variant="secondary"
          className="px-8 md:px-12 py-4 md:py-5 text-base md:text-xl shadow-[0_0_40px_rgba(245,158,11,0.4)] w-full sm:w-auto"
          href="#contact"
        >
          Book Free Consultation
        </Button>
        <Button
          variant="whatsapp"
          className="px-8 md:px-12 py-4 md:py-5 text-base md:text-xl w-full sm:w-auto"
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
        >
          <MessageCircle className="mr-2 md:w-6 md:h-6" size={20} /> Chat on
          WhatsApp
        </Button>
      </div>
    </div>
  </section>
);

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-16 md:py-24 bg-gray-50 relative overflow-hidden"
    >
      <div className="absolute -top-20 -right-20 md:-top-40 md:-right-40 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-blue-100 rounded-full blur-[60px] md:blur-[100px] -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div className="order-2 lg:order-1 mt-8 lg:mt-0">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 md:mb-6 tracking-tight">
              Get in Touch
            </h2>
            <p className="text-base md:text-lg text-gray-600 mb-8 md:mb-12">
              Have questions about studying abroad? Fill out the form or reach
              us directly. Our expert counselors are ready to help.
            </p>

            <div className="space-y-6 md:space-y-8">
              <div className="flex items-start group">
                <div className="bg-white p-3 md:p-4 rounded-xl md:rounded-2xl text-blue-600 mr-4 md:mr-5 shadow-sm border border-gray-100 group-hover:border-amber-400 group-hover:text-amber-500 transition-colors">
                  <Phone size={24} className="md:w-7 md:h-7" />
                </div>
                <div className="pt-0.5 md:pt-1">
                  <h4 className="font-bold text-gray-900 uppercase tracking-wider text-xs md:text-sm mb-1">
                    Phone / WhatsApp
                  </h4>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    className="text-base md:text-xl font-semibold text-gray-600 hover:text-blue-700 transition-colors"
                  >
                    +351 963 233 335
                  </a>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="bg-white p-3 md:p-4 rounded-xl md:rounded-2xl text-blue-600 mr-4 md:mr-5 shadow-sm border border-gray-100 group-hover:border-amber-400 group-hover:text-amber-500 transition-colors">
                  <Mail size={24} className="md:w-7 md:h-7" />
                </div>
                <div className="pt-0.5 md:pt-1">
                  <h4 className="font-bold text-gray-900 uppercase tracking-wider text-xs md:text-sm mb-1">
                    Email Address
                  </h4>
                  <a
                    href="mailto:info@studybridge.com"
                    className="text-base md:text-xl font-semibold text-gray-600 hover:text-blue-700 transition-colors"
                  >
                    info@studybridge.com
                  </a>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="bg-white p-3 md:p-4 rounded-xl md:rounded-2xl text-blue-600 mr-4 md:mr-5 shadow-sm border border-gray-100 group-hover:border-amber-400 group-hover:text-amber-500 transition-colors">
                  <MapPin size={24} className="md:w-7 md:h-7" />
                </div>
                <div className="pt-0.5 md:pt-1">
                  <h4 className="font-bold text-gray-900 uppercase tracking-wider text-xs md:text-sm mb-1">
                    Office Address
                  </h4>
                  <p className="text-sm md:text-lg text-gray-600">
                    Global Education Center, City Tower
                    <br />
                    [Your City/Country Location]
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 md:mt-12">
              <h4 className="font-bold text-gray-900 uppercase tracking-wider text-xs md:text-sm mb-4">
                Connect With Us
              </h4>
              <div className="flex space-x-3 md:space-x-4">
                <a
                  href={FB_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-blue-600 text-white p-3 md:p-4 rounded-full hover:bg-blue-700 hover:scale-110 transition-all shadow-lg shadow-blue-600/30"
                >
                  <FacebookIcon size={20} className="md:w-6 md:h-6" />
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-green-500 text-white p-3 md:p-4 rounded-full hover:bg-green-600 hover:scale-110 transition-all shadow-lg shadow-green-500/30"
                >
                  <MessageCircle size={20} className="md:w-6 md:h-6" />
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="order-1 lg:order-2 bg-white rounded-[24px] md:rounded-[40px] shadow-[0_15px_40px_rgba(0,0,0,0.05)] p-6 sm:p-8 md:p-10 lg:p-12 border border-gray-100">
            <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-6 md:mb-8 tracking-tight">
              Book Free Consultation
            </h3>
            <form
              className="space-y-4 md:space-y-6"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div>
                  <label className="block text-[10px] md:text-xs font-bold text-gray-500 mb-1.5 md:mb-2 uppercase tracking-wide">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 md:px-5 md:py-4 rounded-xl md:rounded-2xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all font-medium text-sm md:text-base"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-[10px] md:text-xs font-bold text-gray-500 mb-1.5 md:mb-2 uppercase tracking-wide">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 md:px-5 md:py-4 rounded-xl md:rounded-2xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all font-medium text-sm md:text-base"
                    placeholder="Doe"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] md:text-xs font-bold text-gray-500 mb-1.5 md:mb-2 uppercase tracking-wide">
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 md:px-5 md:py-4 rounded-xl md:rounded-2xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all font-medium text-sm md:text-base"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-[10px] md:text-xs font-bold text-gray-500 mb-1.5 md:mb-2 uppercase tracking-wide">
                  Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 md:px-5 md:py-4 rounded-xl md:rounded-2xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all font-medium text-sm md:text-base"
                  placeholder="+1 234 567 890"
                />
              </div>
              <div>
                <label className="block text-[10px] md:text-xs font-bold text-gray-500 mb-1.5 md:mb-2 uppercase tracking-wide">
                  Preferred Destination
                </label>
                <select className="w-full px-4 py-3 md:px-5 md:py-4 rounded-xl md:rounded-2xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all font-medium appearance-none text-sm md:text-base">
                  <option>Select a country</option>
                  <option>United Kingdom</option>
                  <option>USA</option>
                  <option>Canada</option>
                  <option>Australia</option>
                  <option>Europe</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] md:text-xs font-bold text-gray-500 mb-1.5 md:mb-2 uppercase tracking-wide">
                  Message
                </label>
                <textarea
                  rows="4"
                  className="w-full px-4 py-3 md:px-5 md:py-4 rounded-xl md:rounded-2xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all resize-none font-medium text-sm md:text-base"
                  placeholder="Tell us about your study goals..."
                ></textarea>
              </div>
              <Button
                variant="primary"
                className="w-full py-4 md:py-5 text-base md:text-lg mt-2 md:mt-4 shadow-xl shadow-blue-600/20"
              >
                Submit Application
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-[#020817] text-gray-400 py-12 md:py-16 border-t border-gray-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 mb-10 md:mb-12">
        <div className="col-span-1 sm:col-span-2 md:col-span-1">
          <div className="flex items-center gap-3 mb-4 md:mb-6">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-800 text-white p-2 md:p-2.5 rounded-xl shadow-lg shadow-blue-900/20">
              <Globe size={24} className="md:w-7 md:h-7" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-black text-white leading-none tracking-tight">
                StudyBridge
              </span>
              <span className="text-[10px] md:text-xs font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-orange-500 tracking-widest">
                TRAVLE WORLD
              </span>
            </div>
          </div>
          <p className="text-sm leading-relaxed mb-6 font-medium">
            Your trusted partner for international education. We bridge the gap
            between your dreams and reality with expert guidance.
          </p>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4 md:mb-6 tracking-wide uppercase text-xs md:text-sm">
            Quick Links
          </h4>
          <ul className="space-y-2 md:space-y-3 text-sm font-medium">
            <li>
              <a
                href="#home"
                className="hover:text-amber-400 transition-colors"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="hover:text-amber-400 transition-colors"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#services"
                className="hover:text-amber-400 transition-colors"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#process"
                className="hover:text-amber-400 transition-colors"
              >
                How it Works
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4 md:mb-6 tracking-wide uppercase text-xs md:text-sm">
            Destinations
          </h4>
          <ul className="space-y-2 md:space-y-3 text-sm font-medium">
            <li>
              <a
                href="#destinations"
                className="hover:text-amber-400 transition-colors"
              >
                Study in UK
              </a>
            </li>
            <li>
              <a
                href="#destinations"
                className="hover:text-amber-400 transition-colors"
              >
                Study in USA
              </a>
            </li>
            <li>
              <a
                href="#destinations"
                className="hover:text-amber-400 transition-colors"
              >
                Study in Canada
              </a>
            </li>
            <li>
              <a
                href="#destinations"
                className="hover:text-amber-400 transition-colors"
              >
                Study in Europe
              </a>
            </li>
          </ul>
        </div>

        <div className="sm:col-span-2 md:col-span-1">
          <h4 className="text-white font-bold mb-4 md:mb-6 tracking-wide uppercase text-xs md:text-sm">
            Contact Info
          </h4>
          <ul className="space-y-3 md:space-y-4 text-sm font-medium">
            <li className="flex items-center">
              <Phone size={16} className="mr-3 text-amber-500" />{" "}
              {WHATSAPP_NUMBER}
            </li>
            <li className="flex items-center">
              <Mail size={16} className="mr-3 text-amber-500" />{" "}
              info@studybridge.com
            </li>
            <li className="flex items-start mt-4 md:mt-6">
              <a
                href={FB_LINK}
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 hover:text-white bg-white/5 p-2.5 md:p-3 rounded-xl hover:bg-blue-600 transition-all"
              >
                <FacebookIcon size={18} className="md:w-5 md:h-5" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-6 md:pt-8 border-t border-gray-800/50 flex flex-col md:flex-row justify-between items-center text-xs font-medium space-y-4 md:space-y-0 text-center md:text-left">
        <p>
          &copy; {new Date().getFullYear()} StudyBridge Travle World. All rights
          reserved.
        </p>
        <div className="flex justify-center space-x-4 md:space-x-6">
          <a href="#" className="hover:text-amber-400 transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-amber-400 transition-colors">
            Terms of Service
          </a>
        </div>
      </div>
    </div>
  </footer>
);

const FloatingWhatsApp = () => (
  <a
    href={`https://wa.me/${WHATSAPP_NUMBER}`}
    target="_blank"
    rel="noreferrer"
    className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 bg-gradient-to-tr from-green-500 to-emerald-600 text-white p-3 md:p-4 rounded-full shadow-[0_10px_30px_rgba(16,185,129,0.4)] hover:scale-110 transition-all duration-300 animate-bounce group"
    aria-label="Contact on WhatsApp"
  >
    <MessageCircle
      size={28}
      className="md:w-[32px] md:h-[32px] group-hover:rotate-12 transition-transform"
    />
  </a>
);

export default function App() {
  return (
    <div className="font-sans text-gray-900 bg-white scroll-smooth selection:bg-amber-400 selection:text-white">
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <WhyChooseUs />
      <Services />
      <CoursesPrograms />
      <Destinations />
      <ScholarshipVisa />
      <Process />
      <Testimonials />
      <Gallery />
      <Team />
      <FAQ />
      <BlogNews />
      <CTAStrip />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
