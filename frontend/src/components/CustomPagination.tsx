import * as React from 'react';
import TablePagination from '@mui/material/TablePagination';
import {
  useGridApiContext,
  useGridSelector,
  gridPageSelector, 
  gridPageSizeSelector,
  gridRowCountSelector,
} from '@mui/x-data-grid';

export default function CustomPagination() {
  const apiRef = useGridApiContext();
  
  const page = useGridSelector(apiRef, gridPageSelector);
  const pageSize = useGridSelector(apiRef, gridPageSizeSelector);
  const rowCount = useGridSelector(apiRef, gridRowCountSelector);

  return (
    <TablePagination
      count={rowCount}
      page={page} 
      rowsPerPage={pageSize}
      onPageChange={(event, newPage) => apiRef.current.setPage(newPage)}
      onRowsPerPageChange={(event) => {
        apiRef.current.setPageSize(Number(event.target.value));
      }}
      rowsPerPageOptions={[5, 10, 20]}
      labelRowsPerPage="Rows:"
      component="div"
      sx={{
        fontFamily: '"Poppins", sans-serif',
        fontSize: '14px',
        color: '#555',
      }}
    />
  );
}