import React, { useState } from 'react';
import { Trash2, GripVertical, ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';

const ExcelTable = ({ columns, data, setData, roleColor }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  // Filter visible columns
  const visibleColumns = columns.filter(col => col.visible);

  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = data.slice(indexOfFirstRow, indexOfLastRow);

  const totalPages = Math.ceil(data.length / rowsPerPage);

  const handleDeleteRow = (index) => {
    const actualIndex = indexOfFirstRow + index;
    setData(data.filter((_, i) => i !== actualIndex));
  };

  const handleCellChange = (rowIndex, colKey, value) => {
    const actualIndex = indexOfFirstRow + rowIndex;
    const newData = [...data];
    newData[actualIndex][colKey] = value;
    setData(newData);
  };

  return (
    <div style={styles.container}>
      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              {visibleColumns.map(col => (
                <th 
                  key={col.id} 
                  style={{...styles.th, width: col.width + 'px', minWidth: col.width + 'px'}}
                >
                  <div style={styles.headerCell}>
                    <span style={styles.headerName}>{col.name.toUpperCase()}</span>
                    {['dropdown', 'date'].includes(col.type) && (
                      <span style={{...styles.typeBadge, color: roleColor, background: `${roleColor}10`}}>
                        {col.type.toUpperCase()}
                      </span>
                    )}
                  </div>
                </th>
              ))}
              <th style={{...styles.th, width: '80px', textAlign: 'center'}}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {currentRows.map((row, rowIndex) => (
              <tr key={rowIndex} style={styles.tr}>
                {visibleColumns.map(col => (
                  <td key={col.id} style={styles.td}>
                    {col.editable ? (
                      <input 
                        style={styles.cellInput}
                        value={row[col.id] || ''}
                        onChange={(e) => handleCellChange(rowIndex, col.id, e.target.value)}
                        placeholder="..."
                      />
                    ) : (
                      <span style={styles.staticCell}>{row[col.id]}</span>
                    )}
                    {col.id === 'status' && row[col.id] && (
                       <span style={{
                         ...styles.statusBadge,
                         ...(row[col.id] === 'Active' ? styles.statusActive : styles.statusPending)
                       }}>
                         {row[col.id]}
                       </span>
                    )}
                  </td>
                ))}
                <td style={{...styles.td, textAlign: 'center'}}>
                  <button onClick={() => handleDeleteRow(rowIndex)} style={styles.deleteBtn}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={styles.footer}>
        <div style={styles.footerInfo}>
          Showing {indexOfFirstRow + 1}-{Math.min(indexOfLastRow, data.length)} of {data.length} rows
        </div>
        <div style={styles.pagination}>
          <button 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => prev - 1)}
            style={{...styles.pageBtn, ...(currentPage === 1 ? styles.pageBtnDisabled : {})}}
          >
            <ChevronLeft size={16} /> Previous
          </button>
          {[...Array(totalPages)].map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrentPage(i + 1)}
              style={{
                ...styles.pageNum,
                ...(currentPage === i + 1 ? {background: roleColor, color: '#fff'} : {})
              }}
            >
              {i + 1}
            </button>
          ))}
          <button 
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => prev + 1)}
            style={{...styles.pageBtn, ...(currentPage === totalPages ? styles.pageBtnDisabled : {})}}
          >
            Next <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    background: '#fff',
    borderRadius: '12px',
    border: '1px solid #eee',
    overflow: 'hidden',
  },
  tableWrapper: {
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
  },
  th: {
    padding: '16px 20px',
    background: '#fafafa',
    borderBottom: '2px solid #eee',
    fontSize: '11px',
    fontWeight: '700',
    color: '#888',
    letterSpacing: '0.05em',
  },
  headerCell: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  typeBadge: {
    padding: '2px 6px',
    borderRadius: '4px',
    fontSize: '9px',
    fontWeight: '800',
  },
  tr: {
    borderBottom: '1px solid #f5f5f5',
    transition: 'background 0.2s',
  },
  td: {
    padding: '12px 20px',
    fontSize: '13px',
    color: '#444',
  },
  cellInput: {
    width: '100%',
    border: 'none',
    background: 'transparent',
    padding: '4px 0',
    fontSize: '13px',
    color: '#444',
    outline: 'none',
  },
  staticCell: {
    fontWeight: '500',
  },
  statusBadge: {
    padding: '4px 10px',
    borderRadius: '12px',
    fontSize: '11px',
    fontWeight: '600',
  },
  statusActive: {
    background: '#f0fdf4',
    color: '#16a34a',
  },
  statusPending: {
    background: '#fffbeb',
    color: '#d97706',
  },
  deleteBtn: {
    background: 'none',
    border: 'none',
    color: '#ff4d4d',
    cursor: 'pointer',
    padding: '4px',
    opacity: 0.7,
    transition: 'opacity 0.2s',
  },
  footer: {
    padding: '16px 24px',
    background: '#fff',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTop: '1px solid #eee',
  },
  footerInfo: {
    fontSize: '12px',
    color: '#888',
  },
  pagination: {
    display: 'flex',
    gap: '4px',
    alignItems: 'center',
  },
  pageBtn: {
    padding: '6px 12px',
    borderRadius: '6px',
    border: '1px solid #eee',
    background: '#fff',
    fontSize: '12px',
    fontWeight: '600',
    color: '#666',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    cursor: 'pointer',
  },
  pageBtnDisabled: {
    opacity: 0.4,
    cursor: 'not-allowed',
  },
  pageNum: {
    width: '30px',
    height: '30px',
    borderRadius: '6px',
    border: '1px solid #eee',
    background: '#fff',
    fontSize: '12px',
    fontWeight: '600',
    color: '#666',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }
};

export default ExcelTable;
