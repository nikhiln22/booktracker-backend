import { Elysia } from "elysia";
import {
  getNotesByBookId,
  createNoteForBook,
} from "../controllers/noteController";

export const noteRoutes = new Elysia({ prefix: "/books" })
  .get("/:id/notes", ({ params }) => getNotesByBookId(params.id))
  .post("/:id/notes", ({ params, body }) => createNoteForBook(params.id, body));
