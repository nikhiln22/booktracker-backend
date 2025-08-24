import { db } from "../db/db";
import { books } from "../models/book";
import { createBookSchema, updateBookSchema } from "../schemas/bookSchema";
import { eq } from "drizzle-orm";
import { uuidSchema } from "../schemas/noteSchema";
import type { IBook } from "../types/bookTypes";
import type { ApiResponse } from "../types/apiResponse";
import { STATUS_CODES } from "../constants/statusCode";

export const getAllBooks = async (): Promise<ApiResponse<IBook[]>> => {
  const allBooks = await db.select().from(books);
  return {
    status: STATUS_CODES.OK,
    message: "Books retrieved successfully",
    data: allBooks,
  };
};

export const createBook = async (
  body: unknown
): Promise<ApiResponse<IBook>> => {
  const validateData = createBookSchema.parse(body);
  const newBook = await db.insert(books).values(validateData).returning();
  return {
    status: STATUS_CODES.CREATED,
    message: "Book created successfully",
    data: newBook[0],
  };
};

export const getSingleBook = async (
  id: string
): Promise<ApiResponse<IBook | null>> => {
  const bookId = uuidSchema.parse(id);
  const book = await db.select().from(books).where(eq(books.id, bookId));

  if (book.length === 0) {
    return {
      status: STATUS_CODES.NOT_FOUND,
      message: "Book not found",
    };
  }

  return {
    status: STATUS_CODES.OK,
    message: "Book retrieved successfully",
    data: book[0],
  };
};

export const updateBook = async (
  id: string,
  body: unknown
): Promise<ApiResponse<IBook | null>> => {
  const bookId = uuidSchema.parse(id);
  const validateData = updateBookSchema.parse(body);

  const updatedBook = await db
    .update(books)
    .set(validateData)
    .where(eq(books.id, bookId))
    .returning();

  if (updatedBook.length === 0) {
    return {
      status: STATUS_CODES.NOT_FOUND,
      message: "Book not found",
    };
  }

  return {
    status: STATUS_CODES.OK,
    message: "Book updated successfully",
    data: updatedBook[0],
  };
};

export const deleteBook = async (id: string): Promise<ApiResponse<null>> => {
  const bookId = uuidSchema.parse(id);

  const deletedBook = await db
    .delete(books)
    .where(eq(books.id, bookId))
    .returning();

  if (deletedBook.length === 0) {
    return {
      status: STATUS_CODES.NOT_FOUND,
      message: "Book not found",
    };
  }

  return {
    status: STATUS_CODES.OK,
    message: "Book deleted successfully",
  };
};
