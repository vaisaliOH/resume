// components/LandingPage.jsx
function LandingPage({ onLoginClick }) {
  return (
    <div className="space-y-12 py-16 px-4 font-sans antialiased text-center bg-gray-50">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 leading-tight tracking-tight">
        <span className="text-indigo-600">🚀</span> AI Resume Analyzer
      </h1>
      <p className="text-gray-600 text-lg sm:text-xl max-w-xl mx-auto leading-relaxed">
        Unlock your career potential with smart, AI-powered resume insights. Get real-time feedback to land your dream job faster and more confidently!
      </p>

      <div className="grid sm:grid-cols-2 gap-8 text-left max-w-5xl mx-auto mt-8">
        <FeatureCard
          title="📄 Upload Resume"
          description="Easily upload your resume in PDF format to get started with a seamless analysis process."
        />
        <FeatureCard
          title="🤖 AI Feedback"
          description="Receive instant, data-driven suggestions from our AI to significantly improve your resume's impact."
        />
        <FeatureCard
          title="🎯 ATS Optimization"
          description="Ensure your resume is perfectly optimized to pass Applicant Tracking Systems with ease."
        />
        <FeatureCard
          title="📊 Detailed Score Report"
          description="Get a comprehensive score and detailed feedback on your formatting, keywords, and overall structure."
        />
      </div>

      <button
        onClick={onLoginClick}
        className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-10 py-4 rounded-full shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50"
      >
        Login / Sign Up to Continue
      </button>
    </div>
  );
}
function FeatureCard({ title, description }) {
  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-white to-indigo-50 p-6 rounded-2xl shadow-md border border-gray-200 transition-transform duration-300 ease-in-out hover:shadow-xl hover:scale-105 hover:border-indigo-500 cursor-pointer">
     
  
      <h3 className="text-xl font-semibold text-indigo-700 mb-2">
        {title}
      </h3>
      <p className="text-sm text-gray-600 leading-relaxed tracking-wide">
        {description}
      </p>
    </div>
  );
}


export default LandingPage;