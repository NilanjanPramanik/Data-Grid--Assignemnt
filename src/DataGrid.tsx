import { useEffect, useMemo, useState } from "react";
import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import DataRow from "./components/DataRow";
import Pagination from "./components/Pagination";
import type { Comment } from "./types";

export default function DataGrid() {
  const [data, setData] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [globalFilter, setGlobalFilter] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function fetchComments() {
      setLoading(true);
      const res = await fetch("https://jsonplaceholder.typicode.com/comments");
      const json: Comment[] = await res.json();
      const target = 1200;
      const expanded: Comment[] = [];
      let nextId = 1;
      while (expanded.length < target) {
        for (const c of json) {
          if (expanded.length >= target) break;
          expanded.push({ ...c, id: nextId++ });
        }
      }

      if (!cancelled) {
        setData(expanded);
        setLoading(false);
      }
    }
    fetchComments();
    return () => {
      cancelled = true;
    };
  }, []);

  const columns = useMemo<ColumnDef<Comment, any>[]>(
    () => [
      {
        accessorKey: "id",
        header: () => <span className="font-medium">ID</span>,
        cell: (info) => info.getValue(),
        enableSorting: true,
        size: 60,
      },
      {
        accessorKey: "name",
        header: () => <span className="font-medium">Name</span>,
        cell: (info) => (
          <div className="truncate max-w-60" title={String(info.getValue())}>
            {info.getValue()}
          </div>
        ),
        enableSorting: true,
      },
      {
        accessorKey: "email",
        header: () => <span className="font-medium">Email</span>,
        cell: (info) => (
          <a href={`mailto:${info.getValue()}`} className="underline text-sm">
            {info.getValue()}
          </a>
        ),
        enableSorting: true,
      },
      {
        accessorKey: "body",
        header: () => <span className="font-medium">Comment</span>,
        cell: (info) => (
          <div
            className="truncate max-w-[420px]"
            title={String(info.getValue())}
          >
            {info.getValue()}
          </div>
        ),
      },
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    state: {
      globalFilter,
    },
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    globalFilterFn: "includesString",
    debugTable: false,
  });

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">
        Data Grid — Comments
      </h2>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div className="flex items-center gap-2 flex-1 w-full">
          <input
            value={globalFilter ?? ""}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="Search (name, email, comment...)"
            className="px-3 py-2 border rounded-md outline-none bg-white w-full sm:w-64 border-stone-200"
          />
          <button
            onClick={() => setGlobalFilter("")}
            className="px-3 py-2 bg-rose-400 text-white rounded-md text-sm cursor-pointer"
          >
            Clear
          </button>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-sm">Rows per page</label>
          <select
            value={table.getState().pagination.pageSize}
            onChange={(e) => table.setPageSize(Number(e.target.value))}
            className="px-2 py-1 border border-stone-200 bg-white rounded-md outline-none cursor-pointer"
          >
            {[10, 20, 50, 100, 200].map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="drop-shadow-sm rounded-lg overflow-hidden border border-stone-200">
        <table className="min-w-full divide-y divide-stone-400 table-fixed">
          <thead className="bg-gray-50">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    colSpan={header.colSpan}
                    className="px-3 py-2 text-left text-sm font-medium text-gray-700"
                  >
                    {header.isPlaceholder ? null : (
                      <div
                        className={`flex items-center gap-2 select-none ${
                          header.column.getCanSort() ? "cursor-pointer" : ""
                        }`}
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                        {{
                          asc: <span>▲</span>,
                          desc: <span>▼</span>,
                        }[header.column.getIsSorted() as string] ?? (
                          <span className="opacity-0">-</span>
                        )}
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody className="bg-white divide-y divide-stone-200">
            {loading ? (
              <tr>
                <td className="px-6 py-4 text-center" colSpan={columns.length}>
                  Loading...
                </td>
              </tr>
            ) : table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="hover:bg-stone-100">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-3 py-2 text-sm align-top">
                      <DataRow
                        onRender={flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                        data={{
                          body: row.original.body,
                          name: row.original.name,
                          email: row.original.email,
                        }}
                      />
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td className="px-6 py-4 text-center" colSpan={columns.length}>
                  No results
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination controls */}
      <Pagination table={table} data={data} />
    </div>
  );
}
