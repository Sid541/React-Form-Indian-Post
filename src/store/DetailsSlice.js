import { createSlice } from "@reduxjs/toolkit";

const DetailsSlice = createSlice({
  name: "details",
  initialState: [],
  reducers: {
    addDetails: (state, action) => {
      return action.payload;   // replace old data
    }
  }
});

export const { addDetails } = DetailsSlice.actions;  // ✅ MUST EXIST
export default DetailsSlice.reducer;