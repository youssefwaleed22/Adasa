import React from 'react'

export default function CategItem({ category, isActive = false , handleCategorySelect, selectedCategory }) {
  return (
    <button
      type="button"
      onClick={() => handleCategorySelect(category)}
      className={`shrink-0 cursor-pointer rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
        selectedCategory === category
          ? 'bg-[#F26522] text-white shadow-[0_0_20px_rgba(242,101,34,0.25)]'
          : 'bg-[#1a1a1a] text-[#9ca3af] hover:bg-[#252525] hover:text-white'
      }`}
    >
      {category}
    </button>
  )
}
