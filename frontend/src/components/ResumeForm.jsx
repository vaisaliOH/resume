import { useState } from "react";
import {
  Upload,
  FileText,
  Loader2,
  CheckCircle,
  AlertTriangle,
  RotateCcw,
  BarChart3,
} from "lucide-react";
import axios from "axios";

export default function ResumeForm() {
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("No file chosen");
  const [jobRole, setJobRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState("analyze"); // New tab state

  const allowedTypes = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) {
      setFile(null);
      setFileName("No file chosen");
      return;
    }

    if (!allowedTypes.includes(selectedFile.type)) {
      setFile(null);
      setFileName("No file chosen");
      setError("Only PDF, DOC, or DOCX files are allowed.");
      return;
    }

    setFile(selectedFile);
    setFileName(selectedFile.name);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError("No file chosen. Please upload a resume.");
      return;
    }

    setLoading(true);
    setError("");
    const formData = new FormData();
    formData.append("resume", file);
    formData.append("jobRole", jobRole);

    try {
      const endpoint =
        tab === "analyze"
          ? "http://localhost:5000/api/resume/analyze"
          : "http://localhost:5000/api/resume/skills-gap";

      const res = await axios.post(endpoint, formData);
      setAnalysis(res.data.analysis);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze resume. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => navigator.clipboard.writeText(analysis);
  const restartForm = () => {
    setFile(null);
    setFileName("No file chosen");
    setAnalysis("");
    setError("");
    setJobRole("");
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-blue-50 to-white px-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-6xl border border-gray-100">
        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={() => setTab("analyze")}
            className={`px-4 py-2 rounded-full text-sm font-semibold ${
              tab === "analyze"
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            Resume Analyzer
          </button>
          <button
            onClick={() => setTab("gap")}
            className={`px-4 py-2 rounded-full text-sm font-semibold ${
              tab === "gap"
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            Skill Gap Analyzer
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Upload Panel */}
          <div className="w-full md:w-1/2 px-2">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-full mb-4">
                {tab === "gap" ? (
                  <BarChart3 className="w-6 h-6 text-indigo-600" />
                ) : (
                  <FileText className="w-6 h-6 text-indigo-600" />
                )}
              </div>
              <h1 className="text-3xl font-bold text-indigo-700 mb-2">
                {tab === "gap" ? "Skill Gap Analyzer" : "AI Resume Analyzer"}
              </h1>
              <p className="text-gray-600">
                {tab === "gap"
                  ? "Find out what skills you're missing for a target job"
                  : "Upload your resume and get instant AI feedback"}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                {/* File upload */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <label className="relative inline-flex items-center justify-center cursor-pointer text-white bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-lg shadow-md transition-all duration-200 hover:shadow-lg">
                    <Upload className="w-4 h-4 mr-2" />
                    <span className="font-medium">Choose Resume</span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                  </label>

                  <div className="flex items-center gap-2 min-w-0">
                    {file ? (
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <div className="min-w-0">
                          <p className="text-gray-700 truncate font-medium">
                            {fileName}
                          </p>
                          <p className="text-gray-500 text-xs">
                            {formatFileSize(file.size)}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-500">{fileName}</span>
                    )}
                  </div>
                </div>
                <p className="text-xs text-gray-400 pl-1">
                  Accepted formats: .pdf, .doc, .docx
                </p>

                {/* Job role input */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Target Job Role <span className="text-gray-400">(required)</span>
                  </label>
                  <input
                    type="text"
                    value={jobRole}
                    onChange={(e) => setJobRole(e.target.value)}
                    placeholder="e.g. Frontend Developer"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className={`w-full bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 transition-all duration-200 font-medium shadow-md hover:shadow-lg flex items-center justify-center gap-2 ${
                  loading ? "opacity-70 cursor-not-allowed" : ""
                }`}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    {tab === "gap" ? "Analyzing Gap..." : "Analyzing Resume..."}
                  </>
                ) : (
                  <>
                    <FileText className="w-4 h-4" />
                    {tab === "gap" ? "Analyze Skill Gap" : "Analyze Resume"}
                  </>
                )}
              </button>

              {error && (
                <div className="flex items-center gap-2 mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0" />
                  <span className="text-red-700 text-sm">{error}</span>
                </div>
              )}
            </form>
          </div>

          {/* Output Panel */}
          <div className="w-full md:w-1/2 px-2">
            {!loading && !analysis && (
              <div className="text-center py-16">
                <h2 className="text-xl font-semibold text-indigo-700 mb-2">
                  Ready for Analysis
                </h2>
                <p className="text-gray-600">
                  Upload your resume and click "Analyze" to begin.
                </p>
              </div>
            )}

            {loading && (
              <div className="text-center py-8">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-full mb-4">
                  <Loader2 className="w-6 h-6 text-indigo-600 animate-spin" />
                </div>
                <p className="text-gray-600">Analyzing your resume...</p>
                <p className="text-sm text-gray-500 mt-1">
                  This may take a few moments
                </p>
              </div>
            )}

            {analysis && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <h2 className="text-xl font-semibold text-indigo-700">
                    {tab === "gap" ? "Skill Gap Analysis" : "AI Feedback"}
                  </h2>
                </div>
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 rounded-xl p-6 max-h-[400px] overflow-auto">
                  <pre className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed font-sans">
                    {analysis}
                  </pre>
                </div>

                <div className="flex gap-3 pt-2 flex-wrap">
                  <button
                    onClick={copyToClipboard}
                    className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors duration-200"
                  >
                    Copy Feedback
                  </button>
                  <button
                    onClick={restartForm}
                    className="px-4 py-2 text-sm bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors duration-200 flex items-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Restart
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
