import React from "react";
import ReactPaginate from "react-paginate";

const Pagination = ({ totalRecords, limit, offset, onPageChange }) => {
  const pageCount = Math.ceil(totalRecords / limit);

  return (
    <div className="mt-4">
      {totalRecords !== 0 && pageCount > 1 && (
        <ReactPaginate
          previousLabel={"←"}
          nextLabel={"→"}
          breakLabel={"..."}
          pageCount={pageCount}
          forcePage={offset}
          marginPagesDisplayed={2}
          pageRangeDisplayed={3}
          onPageChange={onPageChange}
          containerClassName="flex gap-1 justify-center"
          pageClassName="px-3 py-1 border rounded cursor-pointer"
          activeClassName="bg-[#6967ce] text-white"
          previousClassName="px-2 py-1 border rounded cursor-pointer"
          nextClassName="px-2 py-1 border rounded cursor-pointer"
          disabledClassName="opacity-50 cursor-not-allowed"
        />
      )}

      {totalRecords == 0 && <div className="text-center">No record found</div>}
    </div>
  );
};

export default Pagination;
