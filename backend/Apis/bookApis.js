import express from "express";
import {
    uploadBook,
    getAllBooks,
    getBookById,
    updateBook,
    deleteBook,
    getCategories,
    rateBook,
} from "../controller/bookController.js";

const router = express.Router();

router.post("/upload_book", uploadBook);
router.get("/getall_books", getAllBooks);
router.get("/categories", getCategories);
router.get("/book/:id", getBookById);
router.put("/update_book/:id", updateBook);
router.delete("/delete_book/:id", deleteBook);
router.post("/rate_book/:id", rateBook);

export default router;