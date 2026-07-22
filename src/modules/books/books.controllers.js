import { Router } from "express";
import * as bs from "./books.service.js"

export const bookRouter= Router()

bookRouter.post("/books",bs.createBook )
bookRouter.post("/authors",bs.createAuthor )
bookRouter.post("/logs/capped",bs.createCapped )
bookRouter.post("/books/index",bs.createIndex )
bookRouter.post("/",bs.insertBook )
bookRouter.post("/batch",bs.insertBooks )
bookRouter.post("/logs",bs.insertLog )
bookRouter.patch("/books/future",bs.updateBook )
bookRouter.get("/books/title",bs.getBook )
bookRouter.get("/books/year",bs.getBooksWithYear )
bookRouter.get("/books/genre",bs.getBooksWithGenre )
bookRouter.get("/books/skip-limit",bs.getBooksWithSkip )
bookRouter.get("/books/year-integer",bs.getBooksWithIntYear )
bookRouter.get("/books/exclude-genres",bs.getBooksWithoutGenres )
bookRouter.get("/books/aggregate1",bs.getBooksAgg )
bookRouter.get("/books/aggregate2",bs.getBooksAgg2 )
bookRouter.get("/books/aggregate3",bs.getBooksAgg3 )
bookRouter.get("/books/aggregate4",bs.getBooksAgg4 )