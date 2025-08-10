// App.jsx
import { useState } from "react";
import { SignIn, SignedIn, SignedOut, UserButton } from "@clerk/clerk-react";
import ResumeForm from "./components/ResumeForm";
import LandingPage from "./components/LandingPage";
import './App.css';

function App() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white px-4 py-8 flex items-center justify-center">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-md p-10 sm:p-12 space-y-6 border border-indigo-100">

        {/* 1️⃣ Signed in: show app */}
        <SignedIn>
          <div className="flex justify-between items-center">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-indigo-700">
              🎯 Resume Analyzer
            </h1>
            <UserButton afterSignOutUrl="/" />
          </div>

          <p className="text-center text-gray-500 text-sm sm:text-base -mt-3">
            Upload your resume and get instant AI-powered feedback.
          </p>

          <ResumeForm />
        </SignedIn>

        {/* 2️⃣ Signed out: show landing page or login */}
        <SignedOut>
          {!showLogin ? (
            <LandingPage onLoginClick={() => setShowLogin(true)} />
          ) : (
            <SignIn routing="hash" />
          )}
        </SignedOut>

      </div>
    </div>
  );
}

export default App;
