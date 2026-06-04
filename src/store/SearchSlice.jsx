import { createSlice } from '@reduxjs/toolkit';

const searchSlice = createSlice({
  name: 'text',
  initialState: {
    search: '',
    items: [],
    loading: false,
    console: null,
  },
  reducers: {
    requestSearch(state, action) {
      state.loading = true;
    },
    requestSearchSuccess(state, action) {
      state.items = action.payload;
      state.error = false;
      state.loading = false;
    },
    requestSearchFailed(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    changeSearch(state, action) {
      state.search = action.payload;
    },
    resetItems(state, action) {
      state.items = [];
    }
  }
});

export const {
  requestSearch,
  requestSearchSuccess,
  requestSearchFailed,
  changeSearch,
  resetItems
} = searchSlice.actions;
export default searchSlice.reducer;
