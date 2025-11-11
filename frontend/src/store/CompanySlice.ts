import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export interface Company {
  _id?: string;
  companyName: string;
  industry: string;
  location: string;
  foundedIn: number;
  employeesCount: number;
}

interface CompaniesState {
  list: Company[];
  loading: boolean;
  error: string | null;
}

const API_URL = 'https://frontline-delta.vercel.app/api/companies';

export const fetchCompanies = createAsyncThunk<
  Company[],
  { search?: string; location?: string[]; industry?: string[] },
  { rejectValue: string }
>(
  'companies/fetch',
  async (params = {}, { rejectWithValue }) => {
    try {
      const { search = '', location = [], industry = [] } = params;
      const urlParams = new URLSearchParams();
      if (search) urlParams.append('search', search);
      location.forEach(loc => urlParams.append('location', loc));
      industry.forEach(ind => urlParams.append('industry', ind));

      const response = await axios.get(`${API_URL}?${urlParams.toString()}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Failed to fetch companies');
    }
  }
);

const initialState: CompaniesState = {
  list: [],
  loading: false,
  error: null,
};

const companiesSlice = createSlice({
  name: 'companies',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCompanies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCompanies.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchCompanies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Unknown error';
      });
  },
});

export const { clearError } = companiesSlice.actions;
export default companiesSlice.reducer;
