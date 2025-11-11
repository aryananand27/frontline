import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCompanies } from '../store/CompanySlice';
import type{  Company } from '../store/CompanySlice';
import type{ RootState, AppDispatch } from '../store/store';
import CompanyTable from '../components/CompanyTable';
import FilterModal from '../modals/CompanyFilterModal';
import HomeLayout from '../layouts/HomeLayout';
import { TextField, InputAdornment, CircularProgress, Alert } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import type{ GridColDef } from '@mui/x-data-grid';

interface CompanyWithId extends Company {
  id: string | number;
}

interface FilterState {
  location: string[];
  industry: string[];
}

const Home: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [filters, setFilters] = useState<FilterState>({ location: [], industry: [] });
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const dispatch = useDispatch<AppDispatch>();
  const { list: companies, loading, error } = useSelector((state: RootState) => state.companies);

  useEffect(() => {
    dispatch(fetchCompanies({
      search: searchText || undefined,
      location: filters.location.length > 0 ? filters.location : undefined,
      industry: filters.industry.length > 0 ? filters.industry : undefined,
    }));
  }, [dispatch, searchText, filters]);

  const columns: GridColDef<CompanyWithId>[] = [
    { field: 'id', headerName: 'Sl No.', width: 70 },
    { field: 'companyName', headerName: 'Company Name', minWidth: 220, flex: 1 },
    { field: 'industry', headerName: 'Industry', minWidth: 160, flex: 1 },
    { field: 'location', headerName: 'Location', minWidth: 140, flex: 1 },
    { field: 'foundedIn', headerName: 'Founded In', minWidth: 120, flex: 1 },
    { field: 'employeesCount', headerName: 'Employees', minWidth: 140, flex: 1 },
  ];

  const rows: CompanyWithId[] = companies.map((company, index) => ({
    ...company,
    id: company._id || index + 1,
  }));

  return (
    <HomeLayout onOpenFilter={() => setIsFilterOpen(true)}>
      <FilterModal
        open={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApply={(newFilters) => {
          setFilters(newFilters);
          setIsFilterOpen(false);
        }}
      />

      <div className="h-full w-full px-4 py-8 flex-1 overflow-auto bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="max-w-4xl mx-auto mb-8">
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search by Company Name, Industry, Location..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon className="text-gray-500" />
                </InputAdornment>
              ),
            }}
            sx={{
              borderRadius: '16px',
              backgroundColor: 'white',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              '& .MuiOutlinedInput-root': {
                '&:hover fieldset': { borderColor: '#17428E' },
                '&.Mui-focused fieldset': { borderColor: '#17428E', boxShadow: '0 0 0 4px rgba(23,66,142,0.15)' },
              },
              '& .MuiInputBase-input': {
                padding: '16px 20px',
                fontFamily: '"Poppins", sans-serif',
                fontSize: '16px',
                fontWeight: 500,
              },
            }}
          />
        </div>
        {loading && (
          <div className="flex justify-center items-center my-12">
            <CircularProgress size={48} />
          </div>
        )}
        {error && (
          <div className="max-w-4xl mx-auto mb-8">
            <Alert severity="error">
              {error}
            </Alert>
          </div>
        )}
        {!loading && (
          <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
            <CompanyTable
              columns={columns}
              rows={rows}
              pageSizeOptions={[5, 10, 15]}
              initialPageSize={5}
              checkboxSelection={false}
            />
          </div>
        )}
      </div>
    </HomeLayout>
  );
};

export default Home;