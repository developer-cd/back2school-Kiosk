import React from 'react';
import { Eye, Send, Edit, ToggleLeft, ToggleRight } from 'lucide-react';

interface TableColumn {
  key: string;
  label: string;
  width?: string;
}

interface TableProps {
  columns: TableColumn[];
  data: any[];
  onView?: (item: any) => void;
  onSendReminder?: (item: any) => void;
  onEdit?: (item: any) => void;
  onToggleStatus?: (item: any) => void;
  showReminderForIncompleteOnly?: boolean;
}

export function DataTable({ 
  columns, 
  data, 
  onView, 
  onSendReminder, 
  onEdit,
  onToggleStatus,
  showReminderForIncompleteOnly = false 
}: TableProps) {
  return (
    <div className="bg-white rounded-xl border border-[rgba(88,89,91,0.2)] overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[rgba(88,89,91,0.2)]">
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="text-left px-6 py-4 text-sm text-[#58595B]/70"
                  style={{ width: column.width }}
                >
                  {column.label}
                </th>
              ))}
              {(onView || onSendReminder || onEdit || onToggleStatus) && (
                <th className="text-left px-6 py-4 text-sm text-[#58595B]/70 w-32">Actions</th>
              )}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + ((onView || onSendReminder || onEdit || onToggleStatus) ? 1 : 0)}
                  className="px-6 py-8 text-center text-[#58595B]/70"
                >
                  No data available
                </td>
              </tr>
            ) : (
              data.map((row, index) => {
                const shouldShowReminder = showReminderForIncompleteOnly 
                  ? row.status === 'Incomplete' 
                  : true;

                return (
                  <tr
                    key={index}
                    className="border-b border-[rgba(88,89,91,0.1)] last:border-0 hover:bg-[#F5F5F5] transition-colors"
                  >
                    {columns.map((column) => (
                      <td key={column.key} className="px-6 py-4 text-[#58595B]">
                        {column.key === 'status' ? (
                          <span
                            className={`inline-flex px-3 py-1 rounded-full text-xs ${
                              row[column.key] === 'Complete' || row[column.key] === 'Checked In' || row[column.key] === 'Active'
                                ? 'bg-[#8CC63F]/10 text-[#8CC63F]'
                                : row[column.key] === 'Incomplete' || row[column.key] === 'Pending' || row[column.key] === 'Inactive'
                                ? 'bg-[#F05A28]/10 text-[#F05A28]'
                                : 'bg-[#2F9CC5]/10 text-[#2F9CC5]'
                            }`}
                          >
                            {row[column.key]}
                          </span>
                        ) : (
                          row[column.key]
                        )}
                      </td>
                    ))}
                    {(onView || onSendReminder || onEdit || onToggleStatus) && (
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {onView && (
                            <button
                              onClick={() => onView(row)}
                              className="text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors p-1"
                              title="View"
                            >
                              <Eye size={18} />
                            </button>
                          )}
                          {onEdit && (
                            <button
                              onClick={() => onEdit(row)}
                              className="text-[#2F9CC5] hover:text-[#1F6FA9] transition-colors p-1"
                              title="Edit"
                            >
                              <Edit size={18} />
                            </button>
                          )}
                          {onToggleStatus && (
                            <button
                              onClick={() => onToggleStatus(row)}
                              className="text-[#58595B] hover:text-[#2F9CC5] transition-colors p-1"
                              title={row.status === 'Active' ? 'Deactivate' : 'Activate'}
                            >
                              {row.status === 'Active' ? (
                                <ToggleRight size={20} className="text-[#8CC63F]" />
                              ) : (
                                <ToggleLeft size={20} className="text-[#58595B]/50" />
                              )}
                            </button>
                          )}
                          {onSendReminder && shouldShowReminder && (
                            <button
                              onClick={() => onSendReminder(row)}
                              className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-[#F05A28]/10 text-[#F05A28] hover:bg-[#F05A28]/20 rounded-md transition-colors"
                              title="Send Reminder"
                            >
                              <Send size={14} />
                              <span>Remind</span>
                            </button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}