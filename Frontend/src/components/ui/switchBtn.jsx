import React from "react";

function SwitchBtn({ isActive, onClick, content, text, ...props }) {
  return (
     <button
      onClick={onClick}
      className={`flex items-center gap-3 px-2 py-2 rounded-[15px] transition-all duration-300 shadow-md 
        ${isActive 
          ? "bg-white text-[#3b82f6] shadow-[0_0_10px_rgba(59,130,246,0.3)]" 
          : "bg-transparent text-gray-600 hover:bg-[#3b82f6] hover:text-white"}`}
    >
      {content}
      <span className="font-medium">{text}</span>
    </button>
  );
}

export default SwitchBtn;
