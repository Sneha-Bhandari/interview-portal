import React from "react";

const Pagination = ({ currentPage = 1, totalPages = 1, onPageChange }) => {
  if (totalPages <= 1) return null;

  const baseBtn = "px-3 py-1.5 text-sm font-medium rounded-md transition-colors focus:outline-none";
  const activeBtn = "bg-[#004d40] text-white shadow-sm";
  const inactiveBtn = "text-slate-600 hover:bg-slate-100 border border-transparent";
  const disabledBtn = "text-slate-300 cursor-not-allowed";

  return (
    <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 mt-auto">
      <span className="text-sm text-slate-500">
        Page {currentPage} of {totalPages}
      </span>
      <div className="flex gap-1">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`${baseBtn} ${currentPage === 1 ? disabledBtn : inactiveBtn}`}
        >
          Previous
        </button>
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i + 1}
            onClick={() => onPageChange(i + 1)}
            className={`${baseBtn} ${currentPage === i + 1 ? activeBtn : inactiveBtn}`}
          >
            {i + 1}
          </button>
        ))}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`${baseBtn} ${currentPage === totalPages ? disabledBtn : inactiveBtn}`}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;