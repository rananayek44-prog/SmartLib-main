import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FaBook,
  FaBookOpen,
  FaWandMagicSparkles,
  FaMagnifyingGlass,
  FaBookBookmark,
  FaBell,
  FaCalendarCheck,
  FaChartColumn,
  FaArrowRight,
  FaCommentDots,
  FaGraduationCap,
  FaBuildingColumns,
  FaShieldHalved,
  FaCheck,
  FaChevronDown,
} from "react-icons/fa6";
import booksImg from '../img/books.jpg'

function landingpage() {
    const [loginOpen, setLoginOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[#F3EEE3] text-[#111111]">
            <nav className="sticky top-0 z-40 bg-[#F3EEE3]/95 backdrop-blur-sm border-b border-[#111111]/10">
                <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#111111] text-[#F3EEE3]">
                        <FaBook className="h-4 w-4" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-[#111111]">
                        SmartLib
                    </span>
                </div>

                <div className="hidden md:flex items-center gap-8 text-sm">
                    <a href="#home" className="font-semibold text-[#111111]">
                        Home
                    </a>
                    <a href="#features" className="font-medium text-[#111111]/75 hover:text-[#111111] transition-colors">
                        Features
                    </a>
                    <a href="#ai-assistant" className="font-medium text-[#111111]/75 hover:text-[#111111] transition-colors">
                        AI Assistant
                    </a>
                    <a href="#how-it-works" className="font-medium text-[#111111]/75 hover:text-[#111111] transition-colors">
                        How It Works
                    </a>
                    <a href="#about" className="font-medium text-[#111111]/75 hover:text-[#111111] transition-colors">
                        About
                    </a>
                </div>

                <div className="flex items-center gap-4 text-sm">
                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => setLoginOpen(!loginOpen)}
                            className="rounded-lg border border-[#CAC6BC] px-4 py-2 font-semibold text-[#111111] hover:border-[#111111] transition-colors flex items-center gap-2 cursor-pointer"
                        >
                            <span>Login</span>
                            <FaChevronDown className={`w-3 h-3 transition-transform ${loginOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {loginOpen && (
                            <div className="absolute right-0 mt-2 w-48 rounded-xl border border-[#CAC6BC] bg-[#F5F0E5] shadow-lg py-1.5 z-50 flex flex-col">
                                <button
                                    type="button"
                                    className="px-4 py-2.5 text-left text-sm font-medium text-[#111111] hover:bg-[#E7E2D7] hover:text-[#D9541E] transition-colors cursor-pointer"
                                >
                                    Student Login
                                </button>
                                <button
                                    type="button"
                                    className="px-4 py-2.5 text-left text-sm font-medium text-[#111111] hover:bg-[#E7E2D7] hover:text-[#D9541E] transition-colors cursor-pointer"
                                >
                                    Librarian Login
                                </button>
                                <Link
                                    to="/admin-login"
                                    onClick={() => setLoginOpen(false)}
                                    className="px-4 py-2.5 text-sm font-medium text-[#111111] hover:bg-[#E7E2D7] hover:text-[#D9541E] transition-colors"
                                >
                                    Admin Login
                                </Link>
                            </div>
                        )}
                    </div>
                    <Link to="/login" className="rounded-lg bg-[#D9541E] px-5 py-2.5 font-semibold text-[#111111] hover:bg-[#c24817] transition-colors cursor-pointer">
                        Get Started
                    </Link>
                </div>
                </div>
            </nav>
            <div className="hero1 max-w-7xl mx-auto px-8 py-20 flex flex-col lg:flex-row items-center justify-between gap-12 min-h-[calc(100vh-73px)]">
                <div className="leftpart flex flex-col gap-5">
                    <p className='text-[#B13700] text-[14px]'>THE FUTURE OF ACADEMIC LIBRARIES</p>
                    <p className='text-[#111111] font-bold text-7xl'>Your Library. <br /><span className='text-[#D9541E]'>Smarter</span> Than Ever.</p>
                    <p className='text-[#49473F] text-[20px]'>Discover the right books, explore knowledge with AI, and experience a
                        <br />smarter way to manage your academic journey.
                    </p>
                    <div className="btn flex gap-5">
                        <button className="rounded-lg bg-[#D9541E] px-5 py-2.5 font-semibold text-[#111111] hover:bg-[#c24817] transition-colors cursor-pointer">
                            Explore SmartLib
                        </button>
                        <button className="rounded-lg border border-[#D9541E] px-5 py-2.5 font-semibold text-[#111111] hover:bg-[#D9541E]/10 transition-colors cursor-pointer">
                            Meet Your AI Assistant
                        </button>
                    </div>
                </div>
                <div className="rightpart">
                    <div className="box rounded-2xl border border-[#CAC6BC] bg-[#F5F0E5] p-5 w-full max-w-[640px] flex flex-col gap-4 text-[#111111]">
                        <img src={booksImg} alt="Books" className="w-full h-80 object-cover rounded-xl border border-[#CAC6BC]" />
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                            <div className="aicoursematch md:col-span-7 rounded-xl bg-[#111111] text-[#F3EEE3] p-4 flex flex-col justify-between gap-3">
                                <div className="flex items-center justify-between text-xs text-[#CAC6BC] tracking-wider">
                                    <span className="flex items-center gap-2 font-semibold text-[#F3EEE3]">
                                        <span className="w-2 h-2 rounded-full bg-[#D9541E]"></span>
                                        SMARTLIB AI
                                    </span>
                                    <span>COURSE MATCH</span>
                                </div>
                                <p className="text-sm leading-relaxed">
                                    “Recommended for Semester 3 Systems:{' '}
                                    <span className="underline decoration-[#D9541E] underline-offset-4">
                                        Database System Concepts
                                    </span>{' '}
                                    matches your syllabus.”
                                </p>
                                <div className="flex items-center justify-between text-xs text-[#CAC6BC] pt-2 border-t border-[#323029] tracking-wider">
                                    <span>CALL NO. QA76.9</span>
                                    <span className="text-[#F3EEE3]">SHELF B-14</span>
                                </div>
                            </div>

                            <div className="available md:col-span-5 rounded-xl bg-[#F3EEE3] border border-[#CAC6BC] p-4 flex flex-col justify-between gap-3">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <p className="font-semibold text-base">Urban Geography</p>
                                        <p className="text-sm text-[#49473F]">M. R. Sharma</p>
                                    </div>
                                    <FaBookOpen className="w-4 h-4 text-[#D9541E] shrink-0 mt-1" />
                                </div>
                                <div className="flex items-center justify-between text-xs pt-2 border-t border-[#CAC6BC] tracking-wider">
                                    <span className="flex items-center gap-1.5 font-semibold">
                                        <span className="w-2 h-2 rounded-full bg-[#D9541E]"></span>
                                        AVAILABLE
                                    </span>
                                    <span className="text-[#49473F]">3 COPIES</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="hero2 border-y border-[#CAC6BC] bg-[#F5F0E5]">
                <div className="max-w-7xl mx-auto px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#CAC6BC]">
                    <div className="py-4 md:py-0 md:pr-6 flex flex-col gap-1">
                        <span className="text-xs font-semibold text-[#AA3700]">01</span>
                        <p className="text-xl font-semibold text-[#111111]">Intelligent Book Discovery</p>
                    </div>
                    <div className="py-4 md:py-0 md:px-6 flex flex-col gap-1">
                        <span className="text-xs font-semibold text-[#AA3700]">02</span>
                        <p className="text-xl font-semibold text-[#111111]">Personalized Recommendations</p>
                    </div>
                    <div className="py-4 md:py-0 md:px-6 flex flex-col gap-1">
                        <span className="text-xs font-semibold text-[#AA3700]">03</span>
                        <p className="text-xl font-semibold text-[#111111]">Automated Book Management</p>
                    </div>
                    <div className="py-4 md:py-0 md:pl-6 flex flex-col gap-1">
                        <span className="text-xs font-semibold text-[#AA3700]">04</span>
                        <p className="text-xl font-semibold text-[#111111]">Academic-Focused AI</p>
                    </div>
                </div>
            </div>
            <section id="features" className="hero3 max-w-7xl mx-auto px-8 py-20">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
                    <div>
                        <span className="text-xs font-semibold uppercase tracking-widest text-[#AA3700]">
                            CORE CAPABILITIES
                        </span>
                        <h2 className="text-3xl md:text-5xl font-bold text-[#111111] mt-2">
                            Everything Your Library Needs.
                        </h2>
                    </div>
                    <p className="text-[#49473F] text-lg max-w-md">
                        One intelligent platform connecting students, books and library operations.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="p-7 rounded-xl bg-[#F5F0E5] border border-[#CAC6BC] hover:border-[#D9541E] transition-colors flex flex-col gap-4">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-lg bg-[#F3EEE3] border border-[#CAC6BC] text-[#AA3700] flex items-center justify-center shrink-0">
                                <FaWandMagicSparkles className="w-5 h-5" />
                            </div>
                            <h3 className="font-semibold text-[#111111]">AI Smart Assistant</h3>
                        </div>
                        <div className="flex flex-col gap-2 text-sm text-[#49473F]">
                            <p>Ask academic questions in natural language.</p>
                            <p>Get book recommendations based on subject, course and semester.</p>
                        </div>
                    </div>

                    <div className="p-7 rounded-xl bg-[#F5F0E5] border border-[#CAC6BC] hover:border-[#D9541E] transition-colors flex flex-col gap-4">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-lg bg-[#F3EEE3] border border-[#CAC6BC] text-[#AA3700] flex items-center justify-center shrink-0">
                                <FaMagnifyingGlass className="w-5 h-5" />
                            </div>
                            <h3 className="font-semibold text-[#111111]">Smart Book Search</h3>
                        </div>
                        <p className="text-sm text-[#49473F]">
                            Search by title, author, ISBN, subject and keywords.
                        </p>
                    </div>

                    <div className="p-7 rounded-xl bg-[#F5F0E5] border border-[#CAC6BC] hover:border-[#D9541E] transition-colors flex flex-col gap-4">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-lg bg-[#F3EEE3] border border-[#CAC6BC] text-[#AA3700] flex items-center justify-center shrink-0">
                                <FaBookBookmark className="w-5 h-5" />
                            </div>
                            <h3 className="font-semibold text-[#111111]">Personalized Recommendations</h3>
                        </div>
                        <p className="text-sm text-[#49473F]">
                            Discover relevant books based on borrowing history and preferences.
                        </p>
                    </div>

                    <div className="p-7 rounded-xl bg-[#F5F0E5] border border-[#CAC6BC] hover:border-[#D9541E] transition-colors flex flex-col gap-4">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-lg bg-[#F3EEE3] border border-[#CAC6BC] text-[#AA3700] flex items-center justify-center shrink-0">
                                <FaBell className="w-5 h-5" />
                            </div>
                            <h3 className="font-semibold text-[#111111]">Book Reservation</h3>
                        </div>
                        <p className="text-sm text-[#49473F]">
                            Reserve unavailable books and receive availability notifications.
                        </p>
                    </div>

                    <div className="p-7 rounded-xl bg-[#F5F0E5] border border-[#CAC6BC] hover:border-[#D9541E] transition-colors flex flex-col gap-4">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-lg bg-[#F3EEE3] border border-[#CAC6BC] text-[#AA3700] flex items-center justify-center shrink-0">
                                <FaCalendarCheck className="w-5 h-5" />
                            </div>
                            <h3 className="font-semibold text-[#111111]">Automated Fine Management</h3>
                        </div>
                        <p className="text-sm text-[#49473F]">
                            Automatic due-date tracking and overdue fine calculation.
                        </p>
                    </div>

                    <div className="p-7 rounded-xl bg-[#F5F0E5] border border-[#CAC6BC] hover:border-[#D9541E] transition-colors flex flex-col gap-4">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-lg bg-[#F3EEE3] border border-[#CAC6BC] text-[#AA3700] flex items-center justify-center shrink-0">
                                <FaChartColumn className="w-5 h-5" />
                            </div>
                            <h3 className="font-semibold text-[#111111]">Library Analytics</h3>
                        </div>
                        <p className="text-sm text-[#49473F]">
                            Monitor borrowing activities, popular books and overdue records.
                        </p>
                    </div>
                </div>
            </section>
            <section id="ai-assistant" className="hero4 bg-[#111111] text-[#F3EEE3] py-20 border-y border-[#323029]">
                <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Left Column */}
                    <div className="lg:col-span-5 flex flex-col items-start gap-6">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#323029] bg-[#1C1B1B] text-xs font-semibold tracking-wider">
                            <span className="w-2 h-2 rounded-full bg-[#D9541E]"></span>
                            AI LIBRARY ASSISTANT
                        </span>
                        <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                            Meet Your Personal AI Library Assistant.
                        </h2>
                        <p className="text-[#CAC6BC] text-lg">
                            Not sure which book to choose? Just ask SmartLib.
                        </p>
                        <a
                            href="#get-started"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D9541E] text-[#111111] font-semibold hover:bg-[#AA3700] hover:text-[#F3EEE3] transition-colors"
                        >
                            Explore AI Assistant
                            <FaArrowRight className="w-4 h-4" />
                        </a>
                    </div>

                    {/* Right Column: Chat Showcase */}
                    <div className="lg:col-span-7 rounded-2xl border border-[#323029] bg-[#1C1B1B] p-6 flex flex-col gap-6">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#323029] text-xs">
                            <span className="flex items-center gap-2 font-semibold">
                                <FaCommentDots className="w-4 h-4" />
                                SmartLib Academic Query
                            </span>
                            <span className="px-2.5 py-1 rounded border border-[#323029] text-[#CAC6BC] tracking-wider">
                                SAMPLE CONVERSATION · NOT REAL CATALOGUE DATA
                            </span>
                        </div>

                        <div className="flex flex-col gap-4">
                            <div className="flex flex-col items-end gap-1">
                                <span className="text-xs text-[#CAC6BC] tracking-wider">STUDENT</span>
                                <div className="max-w-lg rounded-xl bg-[#D9541E] text-[#111111] px-4 py-3 text-sm font-medium">
                                    “Which is the best book for DBMS for BCA 3rd semester?”
                                </div>
                            </div>

                            <div className="flex flex-col items-start gap-1">
                                <span className="text-xs text-[#CAC6BC] flex items-center gap-1.5 tracking-wider">
                                    <span className="w-2 h-2 rounded-full bg-[#D9541E]"></span>
                                    SMARTLIB AI
                                </span>
                                <div className="max-w-lg rounded-xl bg-[#111111] border border-[#323029] px-4 py-3 text-sm">
                                    “Let me find suitable books from your library catalogue.”
                                </div>
                            </div>
                        </div>

                        {/* Recommended Books */}
                        <div className="flex flex-col gap-3">
                            {/* Book 1 */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#111111] border border-[#323029] hover:border-[#D9541E] transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-20 shrink-0 rounded bg-[#F3EEE3] text-[#111111] p-1.5 flex flex-col justify-between border border-[#CAC6BC]">
                                        <span className="text-[10px] font-semibold text-[#AA3700]">01</span>
                                        <span className="text-xs font-bold border-t border-[#111111] pt-1">DBMS</span>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">Database System Concepts</h4>
                                        <p className="text-xs text-[#CAC6BC]">Abraham Silberschatz, Henry F. Korth · Intermediate</p>
                                    </div>
                                </div>
                                <span className="text-xs font-semibold flex items-center gap-1.5 shrink-0">
                                    <span className="w-2 h-2 rounded-full bg-[#D9541E]"></span>
                                    AVAILABLE · 4 COPIES
                                </span>
                            </div>

                            {/* Book 2 */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#111111] border border-[#323029] hover:border-[#D9541E] transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-20 shrink-0 rounded bg-[#D9541E] text-[#111111] p-1.5 flex flex-col justify-between">
                                        <span className="text-[10px] font-semibold">02</span>
                                        <span className="text-xs font-bold border-t border-[#111111] pt-1">SEM 3</span>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">Fundamentals of Database Systems</h4>
                                        <p className="text-xs text-[#CAC6BC]">Ramez Elmasri, Shamkant B. Navathe · Foundational</p>
                                    </div>
                                </div>
                                <span className="text-xs font-semibold flex items-center gap-1.5 shrink-0">
                                    <span className="w-2 h-2 rounded-full bg-[#D9541E]"></span>
                                    AVAILABLE · 2 COPIES
                                </span>
                            </div>

                            {/* Book 3 */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#111111] border border-[#323029] hover:border-[#D9541E] transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-20 shrink-0 rounded bg-[#E7E2D7] text-[#111111] p-1.5 flex flex-col justify-between border border-[#CAC6BC]">
                                        <span className="text-[10px] font-semibold text-[#49473F]">03</span>
                                        <span className="text-xs font-bold border-t border-[#111111] pt-1">REF</span>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">Database Management Systems</h4>
                                        <p className="text-xs text-[#CAC6BC]">Raghu Ramakrishnan, Johannes Gehrke · Advanced</p>
                                    </div>
                                </div>
                                <span className="text-xs text-[#CAC6BC] flex items-center gap-1.5 shrink-0">
                                    <span className="w-2 h-2 rounded-full bg-[#7A776E]"></span>
                                    RESERVED · WAITLIST
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section id="how-it-works" className="hero5 max-w-7xl mx-auto px-8 py-20">
                <div className="mb-12 max-w-2xl">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#AA3700]">
                        WORKFLOW
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-[#111111] mt-2 leading-tight">
                        Simple for Students. Powerful for Libraries.
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-3">
                            <span className="text-2xl font-bold text-[#AA3700]">01</span>
                            <div className="h-px flex-1 bg-[#CAC6BC]"></div>
                        </div>
                        <h3 className="text-xl font-semibold text-[#111111]">Explore</h3>
                        <p className="text-sm text-[#49473F]">Search and discover academic books.</p>
                    </div>

                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-3">
                            <span className="text-2xl font-bold text-[#AA3700]">02</span>
                            <div className="h-px flex-1 bg-[#CAC6BC]"></div>
                        </div>
                        <h3 className="text-xl font-semibold text-[#111111]">Ask AI</h3>
                        <p className="text-sm text-[#49473F]">Get personalized book recommendations.</p>
                    </div>

                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-3">
                            <span className="text-2xl font-bold text-[#AA3700]">03</span>
                            <div className="h-px flex-1 bg-[#CAC6BC]"></div>
                        </div>
                        <h3 className="text-xl font-semibold text-[#111111]">Borrow or Reserve</h3>
                        <p className="text-sm text-[#49473F]">Request available books or reserve unavailable ones.</p>
                    </div>

                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-3">
                            <span className="text-2xl font-bold text-[#AA3700]">04</span>
                            <div className="h-px flex-1 bg-[#CAC6BC]"></div>
                        </div>
                        <h3 className="text-xl font-semibold text-[#111111]">Stay Updated</h3>
                        <p className="text-sm text-[#49473F]">Track due dates, reservations and notifications.</p>
                    </div>
                </div>
            </section>
            <section id="about" className="hero6 border-t border-[#CAC6BC] bg-[#F5F0E5] py-20">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="mb-12 max-w-2xl">
                        <span className="text-xs font-semibold uppercase tracking-widest text-[#AA3700]">
                            BUILT FOR EVERY ROLE
                        </span>
                        <h2 className="text-3xl md:text-5xl font-bold text-[#111111] mt-2 leading-tight">
                            One Platform. Three Experiences.
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Student */}
                        <div className="p-7 rounded-xl bg-[#F3EEE3] border border-[#CAC6BC] flex flex-col gap-5">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold text-[#AA3700] tracking-wider">EXPERIENCE 01</span>
                                <FaGraduationCap className="w-5 h-5 text-[#111111]" />
                            </div>
                            <h3 className="text-3xl font-bold text-[#111111]">Student</h3>
                            <ul className="flex flex-col gap-3 pt-4 border-t border-[#CAC6BC] text-sm text-[#49473F]">
                                <li className="flex items-start gap-2.5">
                                    <FaCheck className="w-4 h-4 text-[#AA3700] shrink-0 mt-0.5" />
                                    <span>Discover books.</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <FaCheck className="w-4 h-4 text-[#AA3700] shrink-0 mt-0.5" />
                                    <span>Use AI recommendations.</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <FaCheck className="w-4 h-4 text-[#AA3700] shrink-0 mt-0.5" />
                                    <span>Manage borrowed books and reservations.</span>
                                </li>
                            </ul>
                        </div>

                        {/* Librarian */}
                        <div className="p-7 rounded-xl bg-[#E7E2D7] border border-[#CAC6BC] flex flex-col gap-5">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold text-[#AA3700] tracking-wider">EXPERIENCE 02</span>
                                <FaBuildingColumns className="w-5 h-5 text-[#111111]" />
                            </div>
                            <h3 className="text-3xl font-bold text-[#111111]">Librarian</h3>
                            <ul className="flex flex-col gap-3 pt-4 border-t border-[#CAC6BC] text-sm text-[#49473F]">
                                <li className="flex items-start gap-2.5">
                                    <FaCheck className="w-4 h-4 text-[#AA3700] shrink-0 mt-0.5" />
                                    <span>Manage books and physical copies.</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <FaCheck className="w-4 h-4 text-[#AA3700] shrink-0 mt-0.5" />
                                    <span>Issue and return books.</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <FaCheck className="w-4 h-4 text-[#AA3700] shrink-0 mt-0.5" />
                                    <span>Manage fines and reservations.</span>
                                </li>
                            </ul>
                        </div>

                        {/* Administrator */}
                        <div className="p-7 rounded-xl bg-[#111111] text-[#F3EEE3] border border-[#323029] flex flex-col gap-5">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold text-[#CAC6BC] tracking-wider">EXPERIENCE 03</span>
                                <FaShieldHalved className="w-5 h-5 text-[#F3EEE3]" />
                            </div>
                            <h3 className="text-3xl font-bold text-[#F3EEE3]">Administrator</h3>
                            <ul className="flex flex-col gap-3 pt-4 border-t border-[#323029] text-sm text-[#CAC6BC]">
                                <li className="flex items-start gap-2.5">
                                    <FaCheck className="w-4 h-4 text-[#F3EEE3] shrink-0 mt-0.5" />
                                    <span>Manage users and permissions.</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <FaCheck className="w-4 h-4 text-[#F3EEE3] shrink-0 mt-0.5" />
                                    <span>Configure academic curriculum.</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <FaCheck className="w-4 h-4 text-[#F3EEE3] shrink-0 mt-0.5" />
                                    <span>Monitor library analytics.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            <section id="get-started" className="hero7 bg-[#D9541E] text-[#111111] py-20">
                <div className="max-w-7xl mx-auto px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                    <div className="max-w-2xl flex flex-col gap-3">
                        <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                            Make Your Library Experience Smarter.
                        </h2>
                        <p className="text-lg">
                            Discover knowledge, find the right resources and simplify library management with SmartLib.
                        </p>
                    </div>
                    <a
                        href="#home"
                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#111111] text-[#F3EEE3] font-semibold hover:bg-[#1C1B1B] transition-colors shrink-0"
                    >
                        Get Started
                        <FaArrowRight className="w-4 h-4" />
                    </a>
                </div>
            </section>

            <footer className="bg-[#111111] text-[#F3EEE3] border-t border-[#323029]">
                <div className="max-w-7xl mx-auto px-8 py-14">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-[#323029]">
                        <div className="lg:col-span-4 flex flex-col gap-4">
                            <a href="#home" className="flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-[#D9541E] text-[#111111] flex items-center justify-center">
                                    <FaBook className="w-4 h-4" />
                                </span>
                                <span className="text-xl font-bold">SmartLib</span>
                            </a>
                            <p className="text-sm text-[#CAC6BC] max-w-xs leading-relaxed">
                                An intelligent academic library management system uniting curated university collections with course-aware AI book discovery.
                            </p>
                        </div>

                        <div className="lg:col-span-2 flex flex-col gap-2.5 text-sm">
                            <h4 className="text-xs font-semibold uppercase tracking-wider mb-1">Quick Links</h4>
                            <a href="#home" className="text-[#CAC6BC] hover:text-[#F3EEE3]">Home</a>
                            <a href="#features" className="text-[#CAC6BC] hover:text-[#F3EEE3]">Features</a>
                            <a href="#ai-assistant" className="text-[#CAC6BC] hover:text-[#F3EEE3]">AI Assistant</a>
                            <a href="#how-it-works" className="text-[#CAC6BC] hover:text-[#F3EEE3]">How It Works</a>
                            <a href="#about" className="text-[#CAC6BC] hover:text-[#F3EEE3]">About</a>
                        </div>

                        <div className="lg:col-span-2 flex flex-col gap-2.5 text-sm">
                            <h4 className="text-xs font-semibold uppercase tracking-wider mb-1">Features</h4>
                            <a href="#features" className="text-[#CAC6BC] hover:text-[#F3EEE3]">Smart Book Search</a>
                            <a href="#features" className="text-[#CAC6BC] hover:text-[#F3EEE3]">Book Reservation</a>
                            <a href="#features" className="text-[#CAC6BC] hover:text-[#F3EEE3]">Fine Management</a>
                            <a href="#features" className="text-[#CAC6BC] hover:text-[#F3EEE3]">Library Analytics</a>
                        </div>

                        <div className="lg:col-span-2 flex flex-col gap-2.5 text-sm">
                            <h4 className="text-xs font-semibold uppercase tracking-wider mb-1">Portals</h4>
                            <a href="#about" className="text-[#CAC6BC] hover:text-[#F3EEE3]">Student Portal</a>
                            <a href="#about" className="text-[#CAC6BC] hover:text-[#F3EEE3]">Librarian Portal</a>
                            <a href="#about" className="text-[#CAC6BC] hover:text-[#F3EEE3]">Administrator Console</a>
                        </div>

                        <div className="lg:col-span-2 flex flex-col gap-2.5 text-sm text-[#CAC6BC]">
                            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F3EEE3] mb-1">Contact</h4>
                            <span>Academic Support Desk</span>
                            <span>library@smartlib.edu</span>
                            <span>Mon–Sat · 08:00–20:00</span>
                        </div>
                    </div>

                    <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#CAC6BC]">
                        <p>© 2026 SmartLib. Intelligent Library Management System. All rights reserved.</p>
                        <p className="tracking-wider">ACADEMIC EDITION</p>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default landingpage
