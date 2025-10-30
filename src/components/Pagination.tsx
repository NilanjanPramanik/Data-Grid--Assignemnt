import type { Table } from "@tanstack/react-table";
import type { Comment } from "../types";

const Pagination = ({ table, data }: { table: Table<Comment>, data: Comment[] }) => {
  return (
    <div className="flex items-center justify-between mt-3 gap-2">
      <div className="flex items-center gap-2 text-sm">
        <button
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
          className="px-3 py-1 rounded-md border disabled:opacity-50 disabled:cursor-not-allowed border-stone-200 bg-white cursor-pointer"
        >
          Previous
        </button>
        <button
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
          className="px-3 py-1 rounded-md border cursor-pointer border-stone-200 bg-white disabled:opacity-50"
        >
          Next
        </button>

        <span className="ml-2">Page</span>
        <strong>
          {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
        </strong>

        <span className="hidden sm:inline-flex items-center gap-1 ml-2">
          | Go to page:
          <input
            type="number"
            defaultValue={table.getState().pagination.pageIndex + 1}
            onChange={(e) => {
              const page = e.target.value ? Number(e.target.value) - 1 : 0;
              table.setPageIndex(page);
            }}
            className="w-16 ml-1 px-2 py-1 border border-stone-200 bg-white rounded"
          />
        </span>
      </div>

      <div className="text-sm text-gray-600">
        Showing {table.getRowModel().rows.length} of {data.length} rows
      </div>
    </div>
  );
};

export default Pagination;
