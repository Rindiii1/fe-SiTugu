import React, { useState, useMemo } from "react";
import "./Table.css";
import { ArrowBackIosOutlined, ArrowForwardIosOutlined } from "@mui/icons-material";
import { DropDown } from "../dropdown/DropDown";

const Table = ({ columns, data, rowsPerPage = 5, showFilter = true, optionsField }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [filterText, setFilterText] = useState("");
  const [rowsPerPageState, setRowsPerPageState] = useState(rowsPerPage);
  const [filterKey, setFilterKey] = useState("");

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
      pageNumbers.push(<span className="page-btn" key="start-ellipsis">...</span>);
    }

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    for (let i = start; i <= end; i++) {
      pageNumbers.push(createPageButton(i));
    }

    if (currentPage < totalPages - 3) {
      pageNumbers.push(<span className="page-btn" key="end-ellipsis">...</span>);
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

        <div className="pagination-info hidden lg:block">
          Menampilkan {startIndex + 1} - {endIndex} dari {filteredData.length}{" "}
          data
        </div>

        <div className="flex">
          <button
            className="page-btn"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            title="Previous"
          >
            <ArrowBackIosOutlined fontSize="small" />
          </button>
          {pageNumbers}
          <button
            className="page-btn"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            title="Next"
          >
            <ArrowForwardIosOutlined fontSize="small" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="table-wrapper">
      <div className="flex flex-col md:flex-row gap-5 md:items-center">
        <div className="flex-1 flex justify-end md:justify-start">
          {optionsField}
        </div>
        {showFilter && (
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 items-end sm:items-center">
            {filterKey && (
              <input
                type="text"
                placeholder={`Filter berdasarkan ${filterKey
                  .replace(/_/g, ' ')
                  .replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase())}`}
                value={filterText}
                onChange={(e) => {
                  setFilterText(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full max-w-[600px] px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-400 bg-white"
              />
            )}
            <DropDown
              label="Pencarian"
              items={columns.slice(0, -1).map((col) => col.accessor)}
              onSelect={(val) => {
                setFilterKey(val === "Semua" ? "" : val);
                setFilterText("");
                setCurrentPage(1);
              }}
            />
          </div>
        )}
      </div>
      <div className="overflow-x-auto thin-scrollbar">
        <div className="table-scroll">
          <table className="modern-table">
            <thead className="sticky top-0 z-[889]">
              <tr>
                {columns.map((col, index) => (
                  <th
                    key={index}
                    style={{
                      backgroundColor: "#F6F8FA",
                      color: "#7F8188",
                      fontWeight: "bold",
                      borderRadius: "6px",
                      zIndex: "889"
                    }}
                  >
                    {col.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {currentData.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} style={{ textAlign: "center", padding: "1rem" }}>
                    Tidak ada data
                  </td>
                </tr>
              ) : (
                currentData.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {columns.map((col, colIndex) => (
                      <td key={colIndex}>{row[col.accessor]}</td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {renderPagination()}
      </div>
    </div>
  );
};

export default Table;
