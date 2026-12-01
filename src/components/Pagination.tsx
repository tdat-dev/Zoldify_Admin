'use client';

import React from 'react';

interface PaginationProps {
  current: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

/**
 * Tạo dãy số trang có cửa sổ quanh trang hiện tại, hai đầu rút gọn bằng 'gap' (…).
 */
export function pageItems(current: number, total: number): Array<number | 'gap'> {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const start = Math.max(2, current - 2);
  const end = Math.min(total - 1, current + 2);
  const items: Array<number | 'gap'> = [1];
  if (start > 2) items.push('gap');
  for (let p = start; p <= end; p++) items.push(p);
  if (end < total - 1) items.push('gap');
  items.push(total);
  return items;
}

/**
 * Thanh phân trang dùng chung cho các trang quản trị (Trước, số trang rút gọn, Sau).
 */
export default function Pagination({ current, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex flex-wrap justify-center gap-2 mt-6">
      <button
        type="button"
        onClick={() => onPageChange(current - 1)}
        disabled={current <= 1}
        className="shrink-0 px-3 py-1.5 border rounded-lg text-sm disabled:opacity-50 hover:bg-gray-50"
      >
        Trước
      </button>
      {pageItems(current, totalPages).map((p, i) =>
        p === 'gap' ? (
          <span
            key={`gap-${i}`}
            className="shrink-0 w-9 h-9 flex items-center justify-center text-sm text-gray-500"
          >
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p)}
            className={`shrink-0 min-w-9 h-9 px-2.5 inline-flex items-center justify-center tabular-nums rounded-lg text-sm font-medium ${
              p === current
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100 border'
            }`}
          >
            {p}
          </button>
        ),
      )}
      <button
        type="button"
        onClick={() => onPageChange(current + 1)}
        disabled={current >= totalPages}
        className="shrink-0 px-3 py-1.5 border rounded-lg text-sm disabled:opacity-50 hover:bg-gray-50"
      >
        Sau
      </button>
    </div>
  );
}
