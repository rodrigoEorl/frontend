import React from 'react';

interface Props {
  currentPage: number;
  totalPages: number;
  totalRecords: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<Props> = ({
  currentPage, totalPages, totalRecords, pageSize, onPageChange,
}) => {
  if (totalPages <= 1) return null;

  const from = (currentPage - 1) * pageSize + 1;
  const to = Math.min(currentPage * pageSize, totalRecords);

  const pages: (number | '...')[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (currentPage > 3) pages.push('...');
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
      pages.push(i);
    }
    if (currentPage < totalPages - 2) pages.push('...');
    pages.push(totalPages);
  }

  return (
    <nav className="pagination-nav" aria-label="Paginación">
      <span className="pagination-info">
        Mostrando {from}–{to} de {totalRecords} autos
      </span>
      <ul className="pagination-list">
        <li>
          <button
            className="page-btn"
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
            aria-label="Página anterior"
          >
            ‹
          </button>
        </li>
        {pages.map((p, i) =>
          p === '...' ? (
            <li key={`dots-${i}`} aria-hidden="true"><span className="page-dots">…</span></li>
          ) : (
            <li key={p}>
              <button
                className={`page-btn ${p === currentPage ? 'active' : ''}`}
                onClick={() => onPageChange(p as number)}
                aria-label={`Página ${p}`}
                aria-current={p === currentPage ? 'page' : undefined}
              >
                {p}
              </button>
            </li>
          )
        )}
        <li>
          <button
            className="page-btn"
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            aria-label="Página siguiente"
          >
            ›
          </button>
        </li>
      </ul>
    </nav>
  );
};
