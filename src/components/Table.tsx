import React from 'react';

interface TableProps {
  data: any[];
  columns: { key: string; label: string }[];
  loading?: boolean;
}

const Table: React.FC<TableProps> = ({ data, columns, loading }) => (
  <div className="overflow-x-auto">
    <table className="min-w-full bg-white rounded shadow">
      <thead>
        <tr>
          {columns.map(col => (
            <th key={col.key} className="px-4 py-2 text-left font-semibold text-gray-700 border-b">{col.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {loading ? (
          <tr>
            <td colSpan={columns.length} className="text-center py-4">Loading...</td>
          </tr>
        ) : data.length === 0 ? (
          <tr>
            <td colSpan={columns.length} className="text-center py-4">No data found.</td>
          </tr>
        ) : (
          data.map((row, idx) => (
            <tr key={idx} className="hover:bg-gray-100">
              {columns.map(col => (
                <td key={col.key} className="px-4 py-2 border-b">{row[col.key]}</td>
              ))}
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>
);

export default Table;
