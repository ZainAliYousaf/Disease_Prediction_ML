import React, { useState } from "react";

const symptomsList = [
  "itching","skin_rash","chills","cough","high_fever",
  "vomiting","indigestion","stomach_pain","headache",
  "fatigue","nausea","joint_pain","chest_pain",
  "breathlessness","sweating","yellowish_skin"
];

const SymptomForm = ({ onSubmit, loading }) => {
  const [selected, setSelected] = useState([]);
  const [search, setSearch] = useState("");

  const filtered = symptomsList.filter((s) =>
    s.toLowerCase().includes(search.toLowerCase())
  );

  const toggleSymptom = (symptom) => {
    setSelected((prev) =>
      prev.includes(symptom)
        ? prev.filter((s) => s !== symptom)
        : [...prev, symptom]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(selected);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
        Select Symptoms
      </h2>

      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="Search symptoms..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full mb-4 p-2 border rounded-lg 
        bg-white dark:bg-gray-700 
        text-gray-800 dark:text-white 
        placeholder-gray-400 dark:placeholder-gray-300"
      />

      {/* Selected Chips */}
      <div className="flex flex-wrap gap-2 mb-4">
        {selected.map((s) => (
          <span
            key={s}
            className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm cursor-pointer hover:bg-blue-600 transition"
            onClick={() => toggleSymptom(s)}
          >
            {s} ✕
          </span>
        ))}
      </div>

      {/* Symptom List */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-40 overflow-y-auto mb-4">
        {filtered.map((symptom) => (
          <div
            key={symptom}
            onClick={() => toggleSymptom(symptom)}
            className={`p-2 rounded cursor-pointer border transition-all ${
              selected.includes(symptom)
                ? "bg-blue-100 border-blue-500 dark:bg-blue-900 dark:border-blue-400"
                : "bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600"
            }`}
          >
            <span className="text-gray-800 dark:text-gray-200 text-sm">
              {symptom}
            </span>
          </div>
        ))}
      </div>

      {/* Button */}
      <button
        type="submit"
        disabled={loading}
        className={`w-full py-2 rounded-lg text-white font-medium transition ${
          loading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {loading ? "Predicting..." : "Predict Disease"}
      </button>
    </form>
  );
};

export default SymptomForm;