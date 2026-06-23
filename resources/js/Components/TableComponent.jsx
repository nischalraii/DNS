import React from "react";

const TableComponent = ({
  columns,
  data,
  actions,
  onRowClick,
  renderCell,
  emptyMessage = "No records found"
}) => {
  return (
    <div className="table-responsive">
      <table className="table table-bordered table-custom-bg">
        <thead>
          <tr>
            {columns.map((col, index) => (
              <th
                key={index}
                style={{ width: col.width || "auto" }}
                className="bg-table-head"
              >
                {col.title}
              </th>
            ))}
            {actions && <th className="bg-table-head">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {data && data.length > 0 ? (
            data.map((row, rowIndex) => (
              <tr key={row.key || rowIndex} onClick={() => onRowClick?.(row)}>
                {columns.map((col, colIndex) => (
                  <td key={colIndex}>
                    {renderCell
                      ? renderCell(col.value, row[col.value], row)
                      : row[col.value]}
                  </td>
                ))}
                {actions && actions.length > 0 ? (
                  <td className="actions">
                    {actions.map((action, actionIndex) => (
                      <button
                        key={actionIndex}
                        className={action.className}
                        onClick={(e) => {
                          e.stopPropagation();
                          action.handler(row);
                        }}
                      >
                        {action.label}
                      </button>
                    ))}
                  </td>
                ) : (
                  <td className="text-center">
                    No actions available
                  </td>
                )}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length + (actions ? 1 : 0)} className="text-center">
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TableComponent;
