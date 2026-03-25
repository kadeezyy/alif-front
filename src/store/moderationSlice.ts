import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { moderationApi } from '../api/moderation';
import type { Property } from '../types';

interface ModerationState {
  items: Property[];
  current: Property | null;
  loading: boolean;
  actionLoading: boolean;
  error: string | null;
}

const initialState: ModerationState = {
  items: [],
  current: null,
  loading: false,
  actionLoading: false,
  error: null,
};

export const fetchPending = createAsyncThunk('moderation/fetchPending', async () => {
  return await moderationApi.getPending();
});

export const fetchModerationById = createAsyncThunk(
  'moderation/fetchById',
  async (id: number) => {
    return await moderationApi.getById(id);
  },
);

export const approveProperty = createAsyncThunk(
  'moderation/approve',
  async (id: number) => {
    return await moderationApi.approve(id);
  },
);

export const rejectProperty = createAsyncThunk(
  'moderation/reject',
  async (id: number) => {
    return await moderationApi.reject(id);
  },
);

const moderationSlice = createSlice({
  name: 'moderation',
  initialState,
  reducers: {
    clearModerationCurrent(state) {
      state.current = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPending.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPending.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchPending.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Ошибка загрузки';
      })
      .addCase(fetchModerationById.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchModerationById.fulfilled, (state, action) => {
        state.loading = false;
        state.current = action.payload;
      })
      .addCase(fetchModerationById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Ошибка загрузки';
      })
      .addCase(approveProperty.pending, (state) => {
        state.actionLoading = true;
      })
      .addCase(approveProperty.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.items = state.items.filter((item) => item.id !== action.payload.id);
        state.current = action.payload;
      })
      .addCase(approveProperty.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.error.message || 'Ошибка';
      })
      .addCase(rejectProperty.pending, (state) => {
        state.actionLoading = true;
      })
      .addCase(rejectProperty.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.items = state.items.filter((item) => item.id !== action.payload.id);
        state.current = action.payload;
      })
      .addCase(rejectProperty.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.error.message || 'Ошибка';
      });
  },
});

export const { clearModerationCurrent } = moderationSlice.actions;
export default moderationSlice.reducer;
