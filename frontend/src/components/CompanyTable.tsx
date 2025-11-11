import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import type{ GridColDef, GridValidRowModel } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';
import { Box } from '@mui/material';
import CustomPagination from './CustomPagination';

interface CompanyTableProps<T extends GridValidRowModel> {
  columns: GridColDef<T>[];
  rows: T[];
  pageSizeOptions?: number[];
  initialPageSize?: number;
  checkboxSelection?: boolean;
  height?: string;
}

const CompanyTable = <T extends GridValidRowModel & { id: string | number }>({
  columns,
  rows,
  pageSizeOptions = [5, 10],
  initialPageSize = 5,
  checkboxSelection = false,
  height = '100%',
}: CompanyTableProps<T>) => {
  const processedRows = React.useMemo(() => {
    return rows.map((row, index) => ({
      ...row,
      id: row.id ?? `row_${index}`,
    }));
  }, [rows]);

  const enhancedColumns: GridColDef<T>[] = React.useMemo(() => {
    const totalColumns = columns.length;
    const baseFlex = totalColumns > 1 ? 1 / (totalColumns - 1) : 1;

    return columns.map((col) => {
      const baseCol: GridColDef<T> = { ...col };

      if (col.field === 'id' && col.headerName === 'Sl No.') {
        return {
          ...baseCol,
          flex: 0,
          minWidth: 60,
          maxWidth: 60,
          resizable: true,
          sortable: false,
          headerAlign: 'left',
          align: 'left',
          disableColumnMenu: true,
        };
      }

      return {
        ...baseCol,
        flex: baseFlex,
        resizable: true,
        sortable: false,
        headerAlign: 'left',
        align: 'left',
        disableColumnMenu: true,
      };
    });
  }, [columns]);

  return (
    <Box className="w-full h-full flex border-none rounded-md">
      <Paper
        className="w-full h-full"
        sx={{
          height: '100%',
          backgroundColor: 'white',
          borderRadius: '16px',
          overflow: 'hidden',
          boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
        }}
      >
        <DataGrid
          rows={processedRows}
          rowHeight={44}
          columnHeaderHeight={44}
          columns={enhancedColumns}
          checkboxSelection={checkboxSelection}
          disableColumnMenu
          disableRowSelectionOnClick={false}
          pagination
          pageSizeOptions={pageSizeOptions}
          initialState={{
            pagination: {
              paginationModel: { pageSize: initialPageSize },
            },
          }}
          slots={{
            pagination: CustomPagination,
          }}
          sx={{
            width: '100%',
            height: '100%',
            maxHeight: '100%',
            fontWeight: 500,
            fontFamily: '"Poppins", sans-serif',
            '& .MuiDataGrid-main': { top: '0 !important' },
            '& .MuiDataGrid-virtualScroller': {
              '&::-webkit-scrollbar': {
                width: '10px',
                height: '10px',
              },
              '&::-webkit-scrollbar-track': {
                background: '#f1f5f9',
                borderRadius: '12px',
                margin: '8px 0',
              },
              '&::-webkit-scrollbar-thumb': {
                background: 'linear-gradient(145deg, #64748b, #475569)',
                borderRadius: '12px',
                border: '3px solid #ffffff',
                backgroundClip: 'content-box',
              },
              '&::-webkit-scrollbar-thumb:hover': {
                background: 'linear-gradient(145deg, #475569, #334155)',
                backgroundClip: 'content-box',
              },
            },
            '& .MuiDataGrid-columnHeaders': {
              backgroundColor: '#F9FAFB',
              color: '#B0B0B4',
              textAlign: 'left',
              borderRight: '1px solid #E5E7EB',
              fontWeight: 400,
              cursor: 'pointer',
              position: 'sticky',
              top: 0,
              zIndex: 10,
              '& .MuiDataGrid-columnHeaderTitle': {
                fontWeight: 400,
              },
              '&:focus': {
                outline: 'none',
                caretColor: 'transparent',
              },
              '&:focus-within': {
                outline: 'none',
                caretColor: 'transparent',
              },
            },
            '& .MuiDataGrid-cell': {
              borderBottom: '1px solid #E5E7EB',
              borderRight: '2px solid #E5E7EB',
              textAlign: 'left',
              padding: '0px 8px',
              cursor: 'pointer',
              '&:focus': {
                outline: 'none',
                caretColor: 'transparent',
              },
              '&:focus-within': {
                outline: 'none',
                caretColor: 'transparent',
              },
              '&.MuiDataGrid-cell--withRenderer:last-of-type': {
                borderRight: 'none',
              },
            },
            '& .MuiDataGrid-columnHeader': {
              fontWeight: 400,
              borderRight: '2px solid #E5E7EB',
              '&.MuiDataGrid-columnHeader--last:last-of-type': {
                borderRight: 'none',
              },
              cursor: 'pointer',
            },
            '& .MuiDataGrid-columnHeadersInner': {
              borderBottom: '1px solid #E5E7EB',
            },
            '& .MuiDataGrid-columnSeparator': {
              display: 'block',
              width: '1px',
            },
          }}
          getRowId={(row: T): string | number => row.id}
        />
      </Paper>
    </Box>
  );
};

export default CompanyTable;