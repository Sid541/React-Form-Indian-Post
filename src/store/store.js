import {configureStore} from "@reduxjs/toolkit"
import DetailsReducer from "./DetailsSlice"

export const store = configureStore({
    reducer:{
      details:DetailsReducer
    },
})