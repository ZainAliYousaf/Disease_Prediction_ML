import React from "react";

const ResultCard = ({ result }) => {
  if (!result) return null;

  return (
    <div className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-6 transition-all duration-300">

      {/* Disease Name */}
      <h2 className="text-2xl font-bold text-green-600 dark:text-green-400 mb-3">
        {result.predicted_disease}
      </h2>

      {/* Confidence */}
      <p className="mb-2 text-gray-700 dark:text-gray-300">
        <strong>Confidence:</strong> {result.confidence}%
      </p>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-4">
        <div
          className="bg-blue-600 h-3 rounded-full transition-all duration-500"
          style={{ width: `${result.confidence}%` }}
        ></div>
      </div>

      {/* Severity */}
      <p className="mb-3 text-gray-700 dark:text-gray-300">
        <strong>Severity:</strong>
        <span
          className={`ml-2 px-3 py-1 rounded-full text-white text-sm ${
            result.severity === "High"
              ? "bg-red-500"
              : result.severity === "Medium"
              ? "bg-yellow-500"
              : "bg-green-500"
          }`}
        >
          {result.severity}
        </span>
      </p>

      {/* Description */}
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        {result.description}
      </p>

      {/* Top Predictions */}
      <h4 className="font-semibold mb-2 text-gray-800 dark:text-white">
        Other Possibilities:
      </h4>

      <div className="space-y-2">
        {result.top_predictions.map((item, index) => (
          <div
            key={index}
            className="flex justify-between p-3 rounded-lg 
            bg-gray-50 dark:bg-gray-700 
            text-gray-800 dark:text-gray-200 
            hover:scale-[1.02] transition"
          >
            <span>{item.disease}</span>
            <span className="font-medium">{item.probability}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResultCard;