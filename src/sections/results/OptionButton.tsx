import React from "react";
import type { Option } from "./results.types";

interface OptionButtonProps {
  option: Option<string>;
  isSelected: boolean;
  onClick: () => void;
}

export const OptionButton = ({ option, isSelected, onClick }: OptionButtonProps): React.ReactElement => (
  <button
    type="button"
    aria-pressed={isSelected}
    onClick={onClick}
    className={`w-full group relative p-4 rounded-xl border-2 transition-all duration-300 ease-in-out
      hover:shadow-lg motion-safe:hover:scale-[1.02] motion-reduce:transition-none
      focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200
      ${isSelected
        ? "bg-gradient-to-br from-blue-600 to-blue-700 text-white border-blue-600 shadow-lg"
        : "bg-white text-gray-700 border-gray-200 hover:border-blue-300 hover:bg-blue-50"}`}
  >
    <span className="block text-left pr-8 break-words">
      <span className={`block font-semibold text-lg mb-1 ${isSelected ? "text-white" : "text-gray-900"}`}>
        {option.label}
      </span>
      {option.description && (
        <span className={`block text-sm ${isSelected ? "text-blue-100" : "text-gray-500"}`}>
          {option.description}
        </span>
      )}
    </span>
    {isSelected && (
      <span className="absolute top-5 right-3" aria-hidden="true">
        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20" focusable="false">
          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
      </span>
    )}
  </button>
);
