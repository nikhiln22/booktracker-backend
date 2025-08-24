import { Elysia } from "elysia";
import { booksRoute } from "./routes/booksRoute";
import { noteRoutes } from "./routes/notesRoutes";

const app = new Elysia()
  .use(booksRoute)
  .use(noteRoutes)
  .listen(process.env.PORT || 3000);

console.log("Server is running");
