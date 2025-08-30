
import { ADD_BOOK, DELETE_BOOK, FETCH_BOOKS, LOAD_BOOKS, CREATE_BOOK, UPDATE_BOOK, SET_SEARCH_TEXT } from "./ActionType";

export function addBook(book) {
  return {
    type: ADD_BOOK,
    payload: book,
  };
}
export function deleteBook(id) {
  return {
    type: DELETE_BOOK,
    payload: id,
  };
}
// export function updateBook(book) {
//   return {
//     type: UPDATE_BOOK,
//     payload: book,
//   };
// }   
export function fetchBooks(books) {
  return {
    type: FETCH_BOOKS,
    payload: books,
  };
}

export function loadBooks(books) {
  return {
    type: LOAD_BOOKS,
    payload: books,
  };
}
export function createBook(book) {
  return {
    type: CREATE_BOOK,
    payload: book,
  };
}
export function removeBook(id) {
  return {
    type: DELETE_BOOK,
    payload: id,
  };
}

export function updateBook(book) {
  return {
    type: UPDATE_BOOK,
    payload: book,
  };
}

export function searchBooks(text) {
  return {
    type: SET_SEARCH_TEXT,
    payload: text
  }
}
