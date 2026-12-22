import { configureStore } from "@reduxjs/toolkit";
import moviesReducer from "../features/movies/moviesSlice";
import detailReducer from "../features/detail/detailSlice";

export const store = configureStore({
  reducer: {
    movies: moviesReducer,
    detail: detailReducer,
  },
});