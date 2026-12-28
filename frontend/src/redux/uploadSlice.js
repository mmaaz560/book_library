import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

const initialState = {
    book: [],
    uploadedBook: null, // latest uploaded book
    loading: false,
    error: false,
    success: false,
    message: '',
}

export const uploadPost = createAsyncThunk('upload/uploadPost', async(bookData, { rejectWithValue }) => {
    const response = await fetch('http://localhost:5174/api/upload_book', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(bookData)
    });
    const data = await response.json();
    if (!response.ok) {
        return rejectWithValue(data.message || "Book upload nahi hui");
    }
    return data;
})


export const getAllBook = createAsyncThunk('upload/getAllBook', async(_, { rejectWithValue }) => {
    const response = await fetch('http://localhost:5174/api/getall_books')
    const data = await response.json();
    if (!response.ok) {
        return rejectWithValue(data.message || "Failed to fetch books");
    }
    return data;
})

const upload = createSlice({
    name: 'upload',
    initialState,
    reducers: {
        clearUploadState: (state) => {
            state.success = false;
            state.error = false;
            state.message = '';
            state.uploadedBook = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(uploadPost.pending, (state) => {
                state.loading = true;
            })
            .addCase(uploadPost.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.post = action.payload;
                state.message = 'Upload successful';
            })
            .addCase(uploadPost.rejected, (state, action) => {
                state.loading = false;
                state.error = true;
                state.message = action.payload;

            })
            // getAllBook cases
            .addCase(getAllBook.pending, (state) => {
                state.loading = true;
                state.error = false;
            })
            .addCase(getAllBook.fulfilled, (state, action) => {
                state.loading = false;
                state.books = action.payload.books || action.payload || [];
            })
            .addCase(getAllBook.rejected, (state, action) => {
                state.loading = false;
                state.error = true;
                state.message = action.payload || 'Fetch failed';
            });
    }
});

export const {} = upload.actions

export default upload.reducer