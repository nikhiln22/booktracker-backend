import { Elysia } from "elysia";
import {
  getAllBooks,
  createBook,
  getSingleBook,
  updateBook,
  deleteBook,
} from "../controllers/bookController";

export const booksRoute = new Elysia({ prefix: "/books" })
  .get("/", getAllBooks)
  .post("/", ({ body }) => createBook(body))
  .get("/:id", ({ params }) => getSingleBook(params.id))
  .put("/:id", ({ params, body }) => updateBook(params.id, body))
  .delete("/:id", ({ params }) => deleteBook(params.id));
