import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getMovies, searchMovies } from "../../api/tmdb";

const TMDB_MAX_PAGES = 500; // TMDB rejects pages above 500

export const fetchMovies = createAsyncThunk(
  "movies/fetch",
  async ({ category, page, query }, { signal, rejectWithValue }) => {
    try {
      const data =
        category === "search"
          ? await searchMovies(query, page, signal)
          : await getMovies(category, page, signal);

      return {
        results: data.results,
        page: data.page,
        totalPages: Math.min(data.total_pages, TMDB_MAX_PAGES),
        totalResults: data.total_results,
      };
    } catch (err) {
      if (err.name === "AbortError") throw err;
      return rejectWithValue(err.message);
    }
  }
);

const initialState = {
  items: [],
  page: 1,
  totalPages: 1,
  totalResults: 0,
  status: "idle", // idle | loading | succeeded | failed
  error: null,
};

const moviesSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchMovies.fulfilled, (state, { payload }) => {
        state.status = "succeeded";
        state.items = payload.results;
        state.page = payload.page;
        state.totalPages = payload.totalPages;
        state.totalResults = payload.totalResults;
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        if (action.meta.aborted) return; // a newer request replaced this one
        state.status = "failed";
        state.error = action.payload || "Something went wrong.";
      });
  },
});

export default moviesSlice.reducer;