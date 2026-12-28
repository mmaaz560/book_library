import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Book title is required"],
        trim: true,
        maxlength: [200, "Title cannot exceed 200 characters"],
    },

    author: {
        type: String,
        required: [true, "Author name is required"],
        trim: true,
        maxlength: [120, "Author cannot exceed 120 characters"],
    },

    category: {
        type: String,
        required: [true, "Category is required"],
        enum: {
            values: [
                "Fiction",
                "Science",
                "Science Fiction",
                "History",
                "Technology",
                "Self Help",
                "Biography",
                "Poetry",
                "Mystery",
                "Others",
            ],
            message: "{VALUE} is not a valid category",
        },
        default: "Others",
        index: true,
    },

    imageUrl: {
        type: String,
        required: [true, "Image URL is required"],
        trim: true,
        match: [/^https?:\/\/.+/i, "Please provide a valid image URL"],
    },
    bookUrl: { // Poori Book (PDF / EPUB link)
        type: String,
        required: [true, "Book file URL is required"],
        trim: true,
        match: [/^https?:\/\/.+/i, "Please provide a valid book URL"],
    },
    fileFormat: {
        type: String,
        enum: ["pdf", "epub", "txt"],
        default: "pdf",
    },

    description: {
        type: String,
        trim: true,
        default: "",
        maxlength: [2000, "Description too long"],
    },

    // UI Rating: e.g. 4.8 (12k ratings)
    rating: {
        type: Number,
        default: 0,
        min: [0, "Rating cannot be negative"],
        max: [5, "Rating cannot exceed 5"],
    },

    ratingsCount: {
        type: Number,
        default: 0,
        min: 0,
    },

    // UI Badge: "Available"
    isAvailable: {
        type: Boolean,
        default: true,
    },

    copies: {
        type: Number,
        default: 1,
        min: 0,
    },

    // Jo user ne "Add New Book" kiya hai
    addedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null,
    },
}, {
    timestamps: true,
});

// Search aur filtering ke liye indexes
bookSchema.index({ title: "text", author: "text" });
bookSchema.index({ rating: -1 });

const Book = mongoose.model("Book", bookSchema);
export default Book;