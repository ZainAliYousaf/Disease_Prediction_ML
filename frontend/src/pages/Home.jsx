import React, { useState, useEffect } from "react";
import SymptomForm from "../components/SymptomForm";
import ResultCard from "../components/ResultCard";
import { predictDisease } from "../services/api";

const Home = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✅ Default DARK MODE
  const [darkMode, setDarkMode] = useState(true);

  // Apply dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const handleSubmit = async (symptoms) => {
    try {
      setLoading(true);
      setResult(null);

      const data = await predictDisease(symptoms);

      setTimeout(() => {
        setResult(data);
        setLoading(false);
      }, 600);
    } catch (error) {
      console.error(error);
      alert("Error fetching prediction");
      setLoading(false);
    }
  };

  return (
    <div
      className="
      min-h-screen flex flex-col items-center p-6 transition-all duration-500

      /* 🌞 LIGHT MODE (Premium Gradient) */
      bg-gradient-to-br from-blue-100 via-white to-purple-100

      /* 🌙 DARK MODE */
      dark:from-gray-900 dark:via-gray-800 dark:to-black
      "
    >
      {/* Top Section */}
      <div className="w-full max-w-4xl relative mb-8">

        {/* ✅ Centered Heading */}
        <h1 className="text-4xl font-extrabold text-center text-blue-700 dark:text-white">
          AI Disease Predictor
        </h1>

        {/* ✅ Toggle moved right */}
        <div className="absolute right-0 top-0">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-4 py-2 rounded-full 
            bg-gray-200 dark:bg-gray-700 
            text-sm text-black dark:text-white 
            hover:scale-105 transition"
          >
            {darkMode ? "☀ Light" : "🌙 Dark"}
          </button>
        </div>
      </div>

      {/* Subtitle */}
      <p className="text-gray-600 dark:text-gray-300 mb-6 text-center">
        Smart symptom analysis powered by Machine Learning
      </p>

      {/* Glass Card */}
      <div
        className="
        w-full max-w-3xl p-6 rounded-3xl
        backdrop-blur-xl
        bg-white/70 dark:bg-gray-800/60
        border border-white/40 dark:border-gray-700
        shadow-2xl
        "
      >
        <SymptomForm onSubmit={handleSubmit} loading={loading} />
      </div>

      {/* Results */}
      {result && (
        <div className="mt-8 w-full max-w-3xl space-y-4 animate-fade-in">
          <ResultCard result={result} />
          <AISuggestion result={result} />
        </div>
      )}
    </div>
  );
};

export default Home;

/* AI Suggestion */
const AISuggestion = ({ result }) => {
  const getMessage = () => {
    if (result.severity === "High") {
      return "⚠️ This condition may require immediate medical attention.";
    }
    if (result.severity === "Medium") {
      return "⚠️ Monitor your symptoms and consider consulting a doctor.";
    }
    return "✅ This appears mild. Stay hydrated and take rest.";
  };

  return (
    <div
      className="
      p-5 rounded-2xl shadow-lg
      bg-white dark:bg-gray-800
      border-l-4 border-blue-500
      "
    >
      <h3 className="font-semibold text-lg mb-2 text-gray-800 dark:text-white">
        AI Suggestion
      </h3>
      <p className="text-gray-700 dark:text-gray-300">
        {getMessage()}
      </p>
    </div>
  );
};