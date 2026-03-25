import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { adminApi } from '../api/admin';
import type { CreateModeratorPayload, Moderator } from '../types';

interface AdminState {
  moderators: Moderator[];
  loading: boolean;
  actionLoading: boolean;
  error: string | null;
}

const initialState: AdminState = {
  moderators: [],
  loading: false,
  actionLoading: false,
  error: null,
};

export const fetchModerators = createAsyncThunk('admin/fetchModerators', async () => {
  return await adminApi.getModerators();
});

export const createModerator = createAsyncThunk(
  'admin/createModerator',
  async (data: CreateModeratorPayload, { rejectWithValue }) => {
    try {
      return await adminApi.createModerator(data);
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      return rejectWithValue(error.response?.data?.message || 'Ошибка создания');
    }
  },
);

export const deleteModerator = createAsyncThunk(
  'admin/deleteModerator',
  async (id: number) => {
    await adminApi.deleteModerator(id);
    return id;
  },
);

export const toggleModerator = createAsyncThunk(
  'admin/toggleModerator',
  async (id: number) => {
    return await adminApi.toggleModerator(id);
  },
);

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    clearAdminError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchModerators.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchModerators.fulfilled, (state, action) => {
        state.loading = false;
        state.moderators = action.payload;
      })
      .addCase(fetchModerators.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Ошибка загрузки';
      })
      .addCase(createModerator.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
      })
      .addCase(createModerator.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.moderators.push(action.payload);
      })
      .addCase(createModerator.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload as string;
      })
      .addCase(deleteModerator.fulfilled, (state, action) => {
        state.moderators = state.moderators.filter((m) => m.id !== action.payload);
      })
      .addCase(toggleModerator.fulfilled, (state, action) => {
        const idx = state.moderators.findIndex((m) => m.id === action.payload.id);
        if (idx !== -1) {
          state.moderators[idx] = action.payload;
        }
      });
  },
});

export const { clearAdminError } = adminSlice.actions;
export default adminSlice.reducer;
