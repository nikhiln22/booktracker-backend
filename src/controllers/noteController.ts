import { db } from "../db/db";
import { notes } from "../models/note";
import { books } from "../models/book";
import { createNoteSchema } from "../schemas/noteSchema";
import { uuidSchema } from "../schemas/noteSchema";
import { eq } from "drizzle-orm";
import type { INote } from "../types/noteTypes";
import type { ApiResponse } from "../types/apiResponse";
import { STATUS_CODES } from "../constants/statusCode";

export const createNoteForBook = async (
  bookId: string,
  body: unknown
): Promise<ApiResponse<INote | null>> => {
  const validBookId = uuidSchema.parse(bookId);
  const validatedData = createNoteSchema.parse(body);

  const book = await db.select().from(books).where(eq(books.id, validBookId));
  if (book.length === 0) {
    return {
      status: STATUS_CODES.NOT_FOUND,
      message: "Book not found",
      data: null,
    };
  }

  const newNote = await db
    .insert(notes)
    .values({
      ...validatedData,
      bookId: validBookId,
    })
    .returning();

  return {
    status: STATUS_CODES.CREATED,
    message: "Note created successfully",
    data: newNote[0],
  };
};

export const getNotesByBookId = async (
  bookId: string
): Promise<ApiResponse<INote[]>> => {
  const validBookId = uuidSchema.parse(bookId);

  const book = await db.select().from(books).where(eq(books.id, validBookId));
  if (book.length === 0) {
    return {
      status: STATUS_CODES.NOT_FOUND,
      message: "Book not found",
      data: [],
    };
  }

  const bookNotes = await db
    .select()
    .from(notes)
    .where(eq(notes.bookId, validBookId));

  return {
    status: STATUS_CODES.OK,
    message: "Notes retrieved successfully",
    data: bookNotes,
  };
};
