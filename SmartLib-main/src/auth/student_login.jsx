import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaBook, FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa6";
import studentImg from '../img/Student Studying.png'

function login() {
  const [showPassword, setShowPassword] = useState(false)
  return (
    <div className="min-h-screen bg-[#F3EEE3] text-[#111111] flex">
      <div className="right w-full lg:w-1/2 min-h-screen px-8 md:px-14 py-8 flex flex-col justify-between border-r border-[#CAC6BC]">
        {/* Top Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-lg bg-[#111111] text-[#F3EEE3] flex items-center justify-center">
              <FaBook className="w-4 h-4" />
            </span>
            <span className="text-xl font-bold tracking-tight">SmartLib</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D9541E]"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#111111]"></span>
            <span className="w-8 h-px bg-[#CAC6BC]"></span>
          </div>
        </div>

        {/* Center Content */}
        <div className="flex flex-col gap-6 my-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#AA3700]">
              ACADEMIC LIBRARY PORTAL
            </span>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mt-2">
              Your Knowledge. <br />
              <span className="text-[#D9541E]">Your Library.</span>
            </h1>
          </div>

          <p className="text-[#49473F] text-base max-w-md leading-relaxed">
            Access curated university holdings, receive course-aware AI book recommendations, and track your reservations in one quiet, focused space.
          </p>

          {/* Illustration Card */}
          <div className="rounded-2xl border border-[#CAC6BC] bg-[#F5F0E5] p-4 flex flex-col gap-3">
            <img
              src={studentImg}
              alt="Student studying"
              className="w-full h-56 object-cover rounded-xl border border-[#CAC6BC]"
            />
            <div className="flex items-center justify-between text-xs tracking-wider pt-1">
              <span className="flex items-center gap-2 font-semibold text-[#111111]">
                <span className="w-2 h-2 rounded-full bg-[#D9541E]"></span>
                AI CATALOGUE ACTIVE
              </span>
              <span className="text-[#49473F]">CAMPUS EDITION</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#CAC6BC] pt-4 flex items-center justify-between text-xs text-[#49473F]">
          <span>Intelligent Library Management System</span>
          <span className="tracking-wider">EST. 2026</span>
        </div>
      </div>

      {/* Right Side: Sign In Form */}
      <div className="w-full lg:w-1/2 min-h-screen flex items-center justify-center p-8">
        <div className="w-full max-w-md rounded-2xl border border-[#CAC6BC] bg-[#F5F0E5] p-8 flex flex-col gap-5">
          {/* Header */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded bg-[#111111] text-[#F3EEE3] flex items-center justify-center">
                <FaBook className="w-3 h-3" />
              </span>
              <span className="text-xs font-semibold tracking-widest text-[#49473F]">
                SMARTLIB SIGN IN
              </span>
            </div>
            <h2 className="text-3xl font-bold text-[#111111] mt-1">Welcome Back</h2>
            <p className="text-sm text-[#49473F]">Your library journey continues here.</p>
          </div>

          {/* Form */}
          <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#111111]">Email Address</label>
              <input
                type="email"
                placeholder="student@university.edu"
                className="w-full rounded-lg border border-[#CAC6BC] bg-[#F3EEE3] px-3.5 py-2.5 text-sm text-[#111111] placeholder-[#7A776E] focus:outline-none focus:border-[#D9541E]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#111111]">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  className="w-full rounded-lg border border-[#CAC6BC] bg-[#F3EEE3] px-3.5 py-2.5 pr-10 text-sm text-[#111111] placeholder-[#7A776E] focus:outline-none focus:border-[#D9541E]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#49473F] hover:text-[#111111] cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <FaEyeSlash className="w-4 h-4" /> : <FaEye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-[#49473F] cursor-pointer">
                <input type="checkbox" className="rounded border-[#CAC6BC] accent-[#D9541E]" />
                <span>Remember Me</span>
              </label>
              <a href="#forgot" className="font-semibold text-[#AA3700] hover:underline">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-[#D9541E] py-3 text-sm font-semibold text-[#111111] hover:bg-[#AA3700] hover:text-[#F3EEE3] transition-colors cursor-pointer"
            >
              Login
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 text-[11px] font-semibold tracking-widest text-[#7A776E]">
            <div className="h-px flex-1 bg-[#CAC6BC]"></div>
            <span>OR CONTINUE WITH</span>
            <div className="h-px flex-1 bg-[#CAC6BC]"></div>
          </div>

          {/* Google Button */}
          <button
            type="button"
            className="w-full rounded-lg border border-[#CAC6BC] bg-[#F3EEE3] py-2.5 text-sm font-semibold text-[#111111] hover:border-[#111111] transition-colors flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <FaGoogle className="w-4 h-4" />
            <span>Continue with Google</span>
          </button>

          {/* Footer */}
          <p className="text-center text-xs text-[#49473F] pt-2 border-t border-[#CAC6BC]">
            Don’t have an account?{' '}
            <Link to="/register" className="font-semibold text-[#AA3700] hover:underline">
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default login
