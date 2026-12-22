import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getMovieCast, getMovieDetail } from "../../api/tmdb";

export const fetchMovieDetail = createAsyncThunk(
  "detail/fetch",
  async (id, { signal, rejectWithValue }) => {
    try {
      const [movie, credits] = await Promise.all([
        getMovieDetail(id, signal),
        getMovieCast(id, signal),
      ]);
      return { movie, cast: credits.cast || [] };
    } catch (err) {
      if (err.name === "AbortError") throw err;
      return rejectWithValue(err.message);
    }
  }
);

const detailSlice = createSlice({
  name: "detail",
  initialState: { movie: null, cast: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovieDetail.pending, (state) => {
        state.status = "loading";
        state.error = null;
        state.movie = null;
        state.cast = [];
      })
      .addCase(fetchMovieDetail.fulfilled, (state, { payload }) => {
        state.status = "succeeded";
        state.movie = payload.movie;
        state.cast = payload.cast;
      })
      .addCase(fetchMovieDetail.rejected, (state, action) => {
        if (action.meta.aborted) return;
        state.status = "failed";
        state.error = action.payload || "Something went wrong.";
      });
  },
});

export default detailSlice.reducer;