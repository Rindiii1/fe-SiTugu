import React, { useState, useMemo } from "react";
import "./Table.css";

const Table = ({ columns, data, rowsPerPage = 5, filterKey }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [filterText, setFilterText] = useState("");
  const [rowsPerPageState, setRowsPerPageState] = useState(rowsPerPage);

  const filteredData = useMemo(() => {
    if (!filterKey || !filterText) return data;
    return data.filter((row) => {
      const cell = row[filterKey];
      return (
        typeof cell === "string" &&
        cell.toLowerCase().includes(filterText.toLowerCase())
      );
    });
  }, [data, filterKey, filterText]);

  const totalPages = Math.ceil(filteredData.length / rowsPerPageState);
const startIndex = (currentPage - 1) * rowsPerPageState;
const endIndex = Math.min(startIndex + rowsPerPageState, filteredData.length);
const currentData = filteredData.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const renderPagination = () => {
    const pageNumbers = [];

    const createPageButton = (page) => (
      <button
        key={page}
        className={`page-btn ${page === currentPage ? "active" : ""}`}
        onClick={() => handlePageChange(page)}
      >
        {page}
      </button>
    );

    pageNumbers.push(createPageButton(1));

    if (currentPage > 4) {
      pageNumbers.push(<span key="start-ellipsis">...</span>);
    }

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    for (let i = start; i <= end; i++) {
      pageNumbers.push(createPageButton(i));
    }

    if (currentPage < totalPages - 3) {
      pageNumbers.push(<span key="end-ellipsis">...</span>);
    }

    if (totalPages > 1) {
      pageNumbers.push(createPageButton(totalPages));
    }

    return (
      <div className="pagination-container">
        <div className="pagination-left">
          <label htmlFor="rowsPerPage">Tampilkan&nbsp;</label>
          <select
            id="rowsPerPage"
            value={rowsPerPageState}
            onChange={(e) => {
              setRowsPerPageState(parseInt(e.target.value));
              setCurrentPage(1);
            }}
          >
            {[5, 10, 25, 50, 100].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
          <span>&nbsp;data per halaman</span>
        </div>

        <div className="pagination-info">
          Menampilkan {startIndex + 1} - {endIndex} dari {filteredData.length}{" "}
          data
        </div>

        <div className="pagination-controls">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            &lt;
          </button>
          {pageNumbers}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            &gt;
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="table-wrapper">
      {filterKey && (
        <input
          type="text"
          placeholder={`Filter berdasarkan ${filterKey}`}
          value={filterText}
          onChange={(e) => {
            setFilterText(e.target.value);
            setCurrentPage(1);
          }}
          className="filter-input"
        />
      )}
      <table className="modern-table">
        <thead>
          <tr>
            {columns.map((col, index) => (
              <th
                key={index}
                style={{
                  backgroundColor: "#F6F8FA",
                  color: "#7F8188",
                  fontWeight: "bold",
                }}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {currentData.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {columns.map((col, colIndex) => (
                <td key={colIndex}>{row[col.accessor]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {renderPagination()}
    </div>
  );
};

export default Table;
