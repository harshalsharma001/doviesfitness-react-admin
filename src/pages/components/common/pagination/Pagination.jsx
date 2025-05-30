import React from "react";
import ReactPaginate from "react-paginate";

const Pagination = ({ totalRecords, limit, offset, onPageChange }) => {
  const pageCount = Math.ceil(totalRecords / limit);

  return (
    <div className="mt-8">
      {totalRecords !== 0 && pageCount > 1 && (
        <ReactPaginate
          previousLabel={"«"}
          nextLabel={"»"}
          breakLabel={"..."}
          pageCount={pageCount}
          forcePage={offset}
          marginPagesDisplayed={2}
          pageRangeDisplayed={3}
          onPageChange={onPageChange}
          containerClassName="flex gap-1 justify-start text-[14px]"
          disabledClassName="opacity-50 hidden cursor-not-allowed"
          pageLinkClassName="px-[12px] py-[8px] border rounded border-[#ddd] text-[#2b345f] cursor-pointer"
          activeLinkClassName="px-[12px] py-[8px] bg-[#6967ce] text-white border-[#6967ce] rounded"
          previousLinkClassName="px-[12px] py-[8px] border border-[#ddd] text-[#2b345f] cursor-pointer rounded"
          nextLinkClassName="px-[12px] py-[8px] border border-[#ddd] text-[#2b345f] cursor-pointer rounded"
        />
      )}

      {totalRecords == 0 && <div className="text-center">No record found</div>}
    </div>
  );
};

export default Pagination;
