import { Link } from 'react-router-dom';
import './Pagination.css';

function Pagination({ currentPage, totalPages, onPageChange, baseUrl }) {
    const getPageNumbers = () => {
        const pages = [];
        const maxVisible = 5;

        let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
        let end = Math.min(totalPages, start + maxVisible - 1);

        if (end - start + 1 < maxVisible) {
            start = Math.max(1, end - maxVisible + 1);
        }

        for (let i = start; i <= end; i++) {
            pages.push(i);
        }

        return pages;
    };

    if (totalPages <= 1) return null;

    const pageNumbers = getPageNumbers();

    const handlePageClick = (page, e) => {
        if (onPageChange) {
            e.preventDefault();
            onPageChange(page);
        }
    };

    const PageLink = ({ page, children, className = '' }) => {
        if (baseUrl) {
            return (
                <Link
                    to={`${baseUrl}?page=${page}`}
                    className={className}
                    onClick={(e) => handlePageClick(page, e)}
                >
                    {children}
                </Link>
            );
        }
        return (
            <button
                className={className}
                onClick={() => onPageChange && onPageChange(page)}
            >
                {children}
            </button>
        );
    };

    return (
        <nav className="pagination">
            <PageLink
                page={currentPage - 1}
                className={`pagination-btn prev ${currentPage === 1 ? 'disabled' : ''}`}
            >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="15 18 9 12 15 6" />
                </svg>
                Prev
            </PageLink>

            <div className="pagination-pages">
                {pageNumbers[0] > 1 && (
                    <>
                        <PageLink page={1} className="pagination-page">1</PageLink>
                        {pageNumbers[0] > 2 && <span className="pagination-ellipsis">...</span>}
                    </>
                )}

                {pageNumbers.map((page) => (
                    <PageLink
                        key={page}
                        page={page}
                        className={`pagination-page ${page === currentPage ? 'active' : ''}`}
                    >
                        {page}
                    </PageLink>
                ))}

                {pageNumbers[pageNumbers.length - 1] < totalPages && (
                    <>
                        {pageNumbers[pageNumbers.length - 1] < totalPages - 1 && (
                            <span className="pagination-ellipsis">...</span>
                        )}
                        <PageLink page={totalPages} className="pagination-page">{totalPages}</PageLink>
                    </>
                )}
            </div>

            <PageLink
                page={currentPage + 1}
                className={`pagination-btn next ${currentPage === totalPages ? 'disabled' : ''}`}
            >
                Next
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6" />
                </svg>
            </PageLink>
        </nav>
    );
}

export default Pagination;
