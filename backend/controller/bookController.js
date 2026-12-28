import Book from "../model/bookmodel.js";

// ─────────────────────────────────────────────
// POST /upload_book   → create a new book
// ─────────────────────────────────────────────
export const uploadBook = async(req, res) => {
    try {
        const {
            title,
            author,
            category,
            imageUrl,
            bookUrl,
            fileFormat,
            description,
            rating,
            ratingsCount,
            isAvailable,
            copies,
            addedBy,
        } = req.body;

        // // Better error messages than mongoose's default
        // const missing = [];
        // if (!title ? .trim()) missing.push("title");
        // if (!author ? .trim()) missing.push("author");
        // if (!imageUrl ? .trim()) missing.push("imageUrl");

        // if (missing.length) {
        //     return res.status(400).json({
        //         message: "Missing required fields",
        //         missing,
        //     });
        // }

        const book = await Book.create({
            title: title.trim(),
            author: author.trim(),
            category, // falls back to "Others" via schema default
            imageUrl: imageUrl.trim(),
            bookUrl: bookUrl.trim(),
            description,
            fileFormat: fileFormat || detectFormat(bookUrl.trim()),
            rating,
            ratingsCount,
            isAvailable,
            copies,
            addedBy: addedBy || null,
        });

        res.status(201).json({
            message: "Book uploaded successfully",
            book,
        });
    } catch (err) {
        if (err.name === "ValidationError") {
            const errors = {};
            for (const field in err.errors) {
                errors[field] = err.errors[field].message;
            }
            return res.status(400).json({ message: "Validation failed", errors });
        }
        console.error("uploadBook error:", err);
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

// ─────────────────────────────────────────────
// GET /getall_books   → list with filter/sort/search
// ─────────────────────────────────────────────
export const getAllBooks = async(req, res) => {
    try {
        const {
            search, // title/author text
            category, // enum
            available, // "true" | "false"
            minRating, // number 0–5
            sortBy = "createdAt",
            order = "desc", // "asc" | "desc"
            page = 1,
            limit = 12,
        } = req.query;

        const filter = {};
        if (category) filter.category = category;
        if (available !== undefined) filter.isAvailable = available === "true";
        if (minRating) filter.rating = { $gte: Number(minRating) };

        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: "i" } },
                { author: { $regex: search, $options: "i" } },
            ];
        }

        const sortable = ["title", "author", "rating", "createdAt"];
        const sortField = sortable.includes(sortBy) ? sortBy : "createdAt";
        const sortOrder = order === "asc" ? 1 : -1;

        const pageNum = Math.max(1, parseInt(page, 10) || 1);
        const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 12));
        const skip = (pageNum - 1) * limitNum;

        const [books, total] = await Promise.all([
            Book.find(filter)
            .sort({
                [sortField]: sortOrder
            })
            .skip(skip)
            .limit(limitNum)
            .lean(),
            Book.countDocuments(filter),
        ]);

        res.status(200).json({
            message: "Books fetched successfully",
            count: books.length,
            total,
            page: pageNum,
            pages: Math.ceil(total / limitNum),
            books,
        });
    } catch (err) {
        console.error("getAllBooks error:", err);
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

// ─────────────────────────────────────────────
// GET /book/:id
// ─────────────────────────────────────────────
export const getBookById = async(req, res) => {
    try {
        const { id } = req.params;
        if (!/^[0-9a-fA-F]{24}$/.test(id)) {
            return res.status(400).json({ message: "Invalid book ID" });
        }
        const book = await Book.findById(id);
        if (!book) return res.status(404).json({ message: "Book not found" });
        res.status(200).json({ message: "Book fetched", book });
    } catch (err) {
        console.error("getBookById error:", err);
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

// ─────────────────────────────────────────────
// PUT /update_book/:id
// ─────────────────────────────────────────────
export const updateBook = async(req, res) => {
    try {
        const { id } = req.params;
        if (!/^[0-9a-fA-F]{24}$/.test(id)) {
            return res.status(400).json({ message: "Invalid book ID" });
        }

        // Only allow updatable fields (don't let client touch _id, addedBy, etc.)
        const allowed = [
            "title", "author", "category", "imageUrl",
            "description", "rating", "ratingsCount",
            "isAvailable", "copies",
        ];
        const updates = {};
        for (const key of allowed) {
            if (req.body[key] !== undefined) updates[key] = req.body[key];
        }

        const book = await Book.findByIdAndUpdate(id, updates, {
            new: true,
            runValidators: true,
        });
        if (!book) return res.status(404).json({ message: "Book not found" });
        res.status(200).json({ message: "Book updated", book });
    } catch (err) {
        if (err.name === "ValidationError") {
            const errors = {};
            for (const field in err.errors) errors[field] = err.errors[field].message;
            return res.status(400).json({ message: "Validation failed", errors });
        }
        console.error("updateBook error:", err);
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

// ─────────────────────────────────────────────
// DELETE /delete_book/:id
// ─────────────────────────────────────────────
export const deleteBook = async(req, res) => {
    try {
        const { id } = req.params;
        if (!/^[0-9a-fA-F]{24}$/.test(id)) {
            return res.status(400).json({ message: "Invalid book ID" });
        }
        const book = await Book.findByIdAndDelete(id);
        if (!book) return res.status(404).json({ message: "Book not found" });
        res.status(200).json({ message: "Book deleted", book });
    } catch (err) {
        console.error("deleteBook error:", err);
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

// ─────────────────────────────────────────────
// GET /categories   → hard-coded from schema enum
// ─────────────────────────────────────────────
export const getCategories = (req, res) => {
    res.status(200).json({
        categories: [
            "Fiction", "Science", "Science Fiction", "History",
            "Technology", "Self Help", "Biography", "Poetry",
            "Mystery", "Others",
        ],
    });
};

// ─────────────────────────────────────────────
// POST /rate_book/:id   → rolling average rating
// ─────────────────────────────────────────────
export const rateBook = async(req, res) => {
    try {
        const { id } = req.params;
        const { rating } = req.body;

        if (rating === undefined || rating === null) {
            return res.status(400).json({ message: "Rating is required" });
        }
        const value = Number(rating);
        if (Number.isNaN(value) || value < 0 || value > 5) {
            return res.status(400).json({ message: "Rating must be between 0 and 5" });
        }

        const book = await Book.findById(id);
        if (!book) return res.status(404).json({ message: "Book not found" });

        const newTotal = book.rating * book.ratingsCount + value;
        book.ratingsCount += 1;
        book.rating = Number((newTotal / book.ratingsCount).toFixed(2));
        await book.save();

        res.status(200).json({ message: "Rating saved", book });
    } catch (err) {
        console.error("rateBook error:", err);
        res.status(500).json({ message: "Server error", error: err.message });
    }
};