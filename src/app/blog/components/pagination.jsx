'use client';

import { useRouter } from 'next/navigation';

export default function Pagination({ currentPage, totalPages, hasNext, hasPrev }) {
  const router = useRouter();

  if (totalPages <= 1) return null;

  const handlePageChange = (page) => {
    router.push(`/blog?page=${page}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getVisiblePages = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, '...');
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push('...', totalPages);
    } else {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  return (
    <div className="w-full mt-10 flex flex-wrap justify-center gap-2">
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={!hasPrev}
        className={`px-4 py-2 border rounded-md ${
          !hasPrev
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
            : 'bg-white text-gray-700 border-gray-300 hover:bg-[#1f4f97] hover:text-white'
        }`}
      >
        Previous
      </button>

      {getVisiblePages().map((page, index) =>
        page === '...' ? (
          <span key={index} className="px-4 py-2">
            ...
          </span>
        ) : (
          <button
            key={index}
            onClick={() => handlePageChange(page)}
            className={`px-4 py-2 border rounded-md ${
              currentPage === page
                ? 'bg-[#fcb200] text-black border-[#fcb200]'
                : 'bg-white text-gray-700 border-gray-300 hover:bg-[#1f4f97] hover:text-white'
            }`}
          >
            {page}
          </button>
        )
      )}

      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={!hasNext}
        className={`px-4 py-2 border rounded-md ${
          !hasNext
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
            : 'bg-white text-gray-700 border-gray-300 hover:bg-[#1f4f97] hover:text-white'
        }`}
      >
        Next
      </button>
    </div>
  );
}