// components/BookCard.js
"use client";

import Image from "next/image";
import { useDispatch } from "react-redux";
import {DeleteBook} from "../Home/HomeRedux/Logic";
import { updateBook } from "./HomeRedux/Action";

export default function Cart({ book }) {
  const dispatch = useDispatch();
  const deleteBook = (id) => {
    // Implement delete functionality here  
    console.log("Deleting book with id:", id);
    dispatch(DeleteBook(id))
  }
  const updateBookFun = (book) => {
    // Implement update functionality here  
    console.log("Updating book:", book);
    dispatch(updateBook(book))
    // You can dispatch an action to open an edit form or similar
  }
  return (
    <div className="card w-72 shadow-lg rounded-xl overflow-hidden">
      <Image
        src={book.imgUrl}
        alt={book.name}
        width={288}
        height={200}
        className="card-img-top object-cover h-48"
      />
      <div className="card-body p-4">
        <h5 className="card-title text-xl font-semibold">{book.name}</h5>
        <p className="card-text text-gray-600">by {book.author}</p>
      </div>
      <ul className="list-group list-group-flush px-4 text-sm text-gray-700">
        <li className="list-group-item">Price: ${book.price}</li>
        <li className="list-group-item">Published: {book.publishDate}</li>
      </ul>
      <div className="card-body flex gap-4 px-4 pb-4"

      >
        <button
          onClick={() => deleteBook(book.id)}
          className="card-link text-blue-500 hover:underline">
          Delete
        </button>
        <button onClick={()=>updateBookFun(book)}
        className="card-link text-blue-500 hover:underline">
          Edit
        </button>
      </div>
    </div>
  );
}
