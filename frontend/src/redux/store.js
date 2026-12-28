import { configureStore } from "@reduxjs/toolkit"
import uploadReducer from "./uploadSlice.js"

export const store = configureStore({
    reducer: {
        upload: uploadReducer,
    }
})