import { initalState } from "./InitialState";
import { ADD_BOOK, CREATE_BOOK, DELETE_BOOK, FETCH_BOOKS, LOAD_BOOKS, UPDATE_BOOK } from "./ActionType";

export default function HomeReducer (state = initalState, action)  {
  function generateUniqueId() {
  return (
    Date.now().toString(36) +        // timestamp part
    Math.random().toString(36).substr(2, 9) // random part
  );
}



  switch (action.type) {
    case ADD_BOOK:
      return [...state, {
        ...action.payload,
        id: generateUniqueId()
      }];
    case DELETE_BOOK:
      return state.filter((book) => book.id !== action.payload);
    case UPDATE_BOOK:
      return state.map((book) =>
        book.id === action.payload.id ? action.payload : book
      );
    case LOAD_BOOKS:
      return [...state, ...action.payload];

    case FETCH_BOOKS:
      return action.payload;
    case CREATE_BOOK:
      return [...state, action.payload];

    default:
      return state;
  }
}