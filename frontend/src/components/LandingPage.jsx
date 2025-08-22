function LandingPage({ onLoginClick }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-indigo-200 to-purple-200 rounded-full opacity-20 -translate-y-20 translate-x-20 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-blue-200 to-indigo-200 rounded-full opacity-20 translate-y-20 -translate-x-20 animate-pulse delay-1000"></div>
      </div>
      
      <div className="relative z-10 space-y-16 py-20 px-4 font-sans antialiased text-center">
        {/* Hero Section */}
        <div className="space-y-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full shadow-lg mb-6 animate-bounce">
            <span className="text-3xl">🚀</span>
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-800 bg-clip-text text-transparent leading-tight tracking-tight">
            AI Resume Analyzer
          </h1>
          
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 mx-auto rounded-full"></div>
          
          <p className="text-gray-700 text-xl sm:text-2xl max-w-3xl mx-auto leading-relaxed font-light">
            Unlock your career potential with smart, AI-powered resume insights. 
            <span className="font-semibold text-indigo-600"> Get real-time feedback</span> to land your dream job faster and more confidently!
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left max-w-7xl mx-auto mt-16">
          <FeatureCard
            icon="📄"
            title="Upload Resume"
            description="Easily upload your resume in PDF format to get started with a seamless analysis process."
            delay="0"
          />
          <FeatureCard
            icon="🤖"
            title="AI Feedback"
            description="Receive instant, data-driven suggestions from our AI to significantly improve your resume's impact."
            delay="100"
          />
          <FeatureCard
            icon="🎯"
            title="ATS Optimization"
            description="Ensure your resume is perfectly optimized to pass Applicant Tracking Systems with ease."
            delay="200"
          />
          <FeatureCard
            icon="📊"
            title="Score Report"
            description="Get a comprehensive score and detailed feedback on your formatting, keywords, and overall structure."
            delay="300"
          />
        </div>

        {/* CTA Section */}
        <div className="space-y-6 animate-fade-in-up">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
            <button
              onClick={onLoginClick}
              className="group relative w-full sm:w-auto bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold px-12 py-5 rounded-2xl shadow-xl transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50 overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Get Started Now
                <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
          
          <p className="text-sm text-gray-500 max-w-md mx-auto">
            Join thousands of professionals who have improved their resumes with our AI-powered insights
          </p>
        </div>
      </div>
    </div>
  );
}
function FeatureCard({ icon, title, description, delay }) {
  return (
    <div 
      className={`group flex flex-col h-full bg-white/70 backdrop-blur-sm p-8 rounded-3xl shadow-lg border border-white/20 transition-all duration-500 ease-in-out hover:shadow-2xl hover:scale-105 hover:bg-white/90 cursor-pointer transform hover:-translate-y-2 animate-fade-in-up`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
        <span className="text-2xl">{icon}</span>
      </div>
      
      <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-indigo-600 transition-colors duration-300">
        {title}
      </h3>
      
      <p className="text-gray-600 leading-relaxed text-sm flex-grow group-hover:text-gray-700 transition-colors duration-300">
        {description}
      </p>
      
      <div className="mt-6 opacity-0 group-hover:opacity-100 transition-all duration-300">
        <div className="w-full h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
      </div>
    </div>
  );
}


export default LandingPage;