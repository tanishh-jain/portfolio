import React from "react";

const LanguageMeter = ({ languages }) => {
  return (
    <div className="bg-white border rounded-xl shadow-sm p-4">
      <h3 className="text-center font-semibold text-gray-900 mb-2">Languages</h3>

      <div className="flex flex-wrap gap-3 justify-center">
        {languages.map((lang, i) => (
          <span
            key={i}
            className="px-6 py-2 bg-black text-white text-sm rounded-full shadow-sm"
          >
            {lang}
          </span>
        ))}
      </div>
    </div>
  );
};

export default LanguageMeter;
