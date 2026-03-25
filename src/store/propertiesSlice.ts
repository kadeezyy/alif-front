import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { propertiesApi } from '../api/properties';
import type { Property, PropertyFilters } from '../types';

interface PropertiesState {
  items: Property[];
  current: Property | null;
  filters: PropertyFilters;
  loading: boolean;
  error: string | null;
}

const initialState: PropertiesState = {
  items: [],
  current: null,
  filters: {},
  loading: false,
  error: null,
};

export const fetchProperties = createAsyncThunk(
  'properties/fetchAll',
  async (filters: PropertyFilters | undefined) => {
    return await propertiesApi.getAll(filters);
  },
);

export const fetchPropertyById = createAsyncThunk(
  'properties/fetchById',
  async (id: number) => {
    return await propertiesApi.getById(id);
  },
);

const propertiesSlice = createSlice({
  name: 'properties',
  initialState,
  reducers: {
    setFilters(state, action) {
      state.filters = action.payload;
    },
    clearFilters(state) {
      state.filters = {};
    },
    clearCurrent(state) {
      state.current = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProperties.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProperties.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProperties.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Ошибка загрузки';
      })
      .addCase(fetchPropertyById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPropertyById.fulfilled, (state, action) => {
        state.loading = false;
        state.current = action.payload;
      })
      .addCase(fetchPropertyById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Ошибка загрузки';
      });
  },
});

export const { setFilters, clearFilters, clearCurrent } = propertiesSlice.actions;
export default propertiesSlice.reducer;
