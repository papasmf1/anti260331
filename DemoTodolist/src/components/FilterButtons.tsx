"use client";

import React from "react";

export type FilterType = "ALL" | "ACTIVE" | "COMPLETED";

interface FilterButtonsProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  itemsLeft: number;
}

export default function FilterButtons({
  currentFilter,
  onFilterChange,
  itemsLeft,
}: FilterButtonsProps) {
  const filters: { label: string; value: FilterType }[] = [
    { label: "All", value: "ALL" },
    { label: "Active", value: "ACTIVE" },
    { label: "Completed", value: "COMPLETED" },
  ];

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between p-4 bg-white/50 rounded-xl mt-4 text-sm text-gray-500 shadow-sm border border-gray-100">
      <span className="mb-3 sm:mb-0">
        {itemsLeft} item{itemsLeft !== 1 ? "s" : ""} left
      </span>
      <div className="flex gap-2">
        {filters.map((filter) => (
          <button
            key={filter.value}
            onClick={() => onFilterChange(filter.value)}
            className={`px-4 py-1.5 rounded-lg transition-all ${
              currentFilter === filter.value
                ? "bg-brand-blue text-white shadow-sm font-medium"
                : "hover:bg-gray-200/50 hover:text-gray-800"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>
    </div>
  );
}
