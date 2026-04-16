import { createAsyncThunk } from "@reduxjs/toolkit";
import { categoryAPI } from "../../shared/api/сategoryAPI";
import { type Category } from "../../shared/store/types";

export const fetchCategories = createAsyncThunk<Category[]>(
  "categories/fetchCategories",
  async () => {
    const categories = await categoryAPI.fetchCategories();
    return categories;
  },
);

export const removeCategoriesThink = createAsyncThunk(
  "categories/removeCategories",
  async (_, { dispatch }) => {
    await categoryAPI.removeCategories();
    dispatch(fetchCategories());
  },
);

export const restoreCategoriesThink = createAsyncThunk(
  "categories/restoreCategories",
  async (_, { dispatch }) => {
    await categoryAPI.restoreCategories();
    dispatch(fetchCategories());
  },
);

export const createCategoryThink = createAsyncThunk(
  "categories/createCategory",
  async (_, { dispatch }) => {
    await categoryAPI.createCategory();
    dispatch(fetchCategories());
  },
);

export const editCategoryThink = createAsyncThunk(
  "categories/editCategory",
  async (_, { dispatch }) => {
    await categoryAPI.editCategory();
    dispatch(fetchCategories());
  },
);
