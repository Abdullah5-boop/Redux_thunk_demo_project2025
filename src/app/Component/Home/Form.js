"use client";
import { useState } from "react";
import { useDispatch,useSelector } from "react-redux";
import { createBooks } from "./HomeRedux/Logic";

export default function BookForm() {
  const dispatch = useDispatch();
const store = useSelector((state) => state.HomeReducer);
  const [book, setBook] = useState({
    name: "",
    author: "",
    price: "",
    publishDate: "",
    imgUrl: ""
  });


  const handleChange = (e) => {
    const { name, value } = e.target;
    setBook((prev) => ({ ...prev, [name]: value }));
    
  };
  function idGenerator() {
    let ids ='_' + Math.random().toString(36).substr(2, 9);
    if(store.find(item=>item.id===ids)){
      return idGenerator();
    }
    else {

      return ids;
    }
    
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    
    console.log("Submitted Book:", book);
    const data = {...book, id: idGenerator()}

    console.log('createBooks started')
    dispatch(createBooks(data));
    console.log('createBooks finished')
     setBook({
    name: "",
    author: "",
    price: "",
    publishDate: "",
    imgUrl: ""
  }); 

    // here you can call an API to save the book
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-white border border-gray-400 rounded-lg">
      <div className="grid md:grid-cols-2 md:gap-6">

        {/* Book Name */}
        <div className="relative z-0 w-full mb-5 group">
          <input
            type="text"
            name="name"
            value={book.name}
            onChange={handleChange}
            id="book_name"
            placeholder=" "
            required
            className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 
            border-b-2 border-gray-300 appearance-none focus:outline-none 
            focus:ring-0 focus:border-blue-600 peer"
          />
          <label
            htmlFor="book_name"
            className="peer-focus:font-medium absolute text-sm text-gray-500 
            duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] 
            peer-focus:start-0 peer-focus:text-blue-600 
            peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 
            peer-focus:scale-75 peer-focus:-translate-y-6"
          >
            Book Name
          </label>
        </div>

        {/* Author */}
        <div className="relative z-0 w-full mb-5 group">
          <input
            type="text"
            name="author"
            value={book.author}
            onChange={handleChange}
            id="book_author"
            placeholder=" "
            required
            className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 
            border-b-2 border-gray-300 appearance-none focus:outline-none 
            focus:ring-0 focus:border-blue-600 peer"
          />
          <label
            htmlFor="book_author"
            className="peer-focus:font-medium absolute text-sm text-gray-500 
            duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] 
            peer-focus:start-0 peer-focus:text-blue-600 
            peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 
            peer-focus:scale-75 peer-focus:-translate-y-6"
          >
            Author
          </label>
        </div>
      </div>

      <div className="grid md:grid-cols-2 md:gap-6">
        {/* Price */}
        <div className="relative z-0 w-full mb-5 group">
          <input
            type="number"
            step="0.01"
            name="price"
            value={book.price}
            onChange={handleChange}
            id="book_price"
            placeholder=" "
            required
            className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 
            border-b-2 border-gray-300 appearance-none focus:outline-none 
            focus:ring-0 focus:border-blue-600 peer"
          />
          <label
            htmlFor="book_price"
            className="peer-focus:font-medium absolute text-sm text-gray-500 
            duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] 
            peer-focus:start-0 peer-focus:text-blue-600 
            peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 
            peer-focus:scale-75 peer-focus:-translate-y-6"
          >
            Price
          </label>
        </div>

        {/* Publish Date */}
        <div className="relative z-0 w-full mb-5 group">
          <input
            type="date"
            name="publishDate"
            value={book.publishDate}
            onChange={handleChange}
            id="publish_date"
            placeholder=" "
            required
            className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 
            border-b-2 border-gray-300 appearance-none focus:outline-none 
            focus:ring-0 focus:border-blue-600 peer"
          />
          <label
            htmlFor="publish_date"
            className="peer-focus:font-medium absolute text-sm text-gray-500 
            duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] 
            peer-focus:start-0 peer-focus:text-blue-600 
            peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 
            peer-focus:scale-75 peer-focus:-translate-y-6"
          >
            Publish Date
          </label>
        </div>
      </div>

      {/* Image URL */}
      <div className="relative z-0 w-full mb-5 group">
        <input
          type="url"
          name="imgUrl"
          value={book.imgUrl}
          onChange={handleChange}
          id="book_img"
          placeholder=" "
          required
          className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 
          border-b-2 border-gray-300 appearance-none focus:outline-none 
          focus:ring-0 focus:border-blue-600 peer"
        />
        <label
          htmlFor="book_img"
          className="peer-focus:font-medium absolute text-sm text-gray-500 
          duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] 
          peer-focus:start-0 peer-focus:text-blue-600 
          peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 
          peer-focus:scale-75 peer-focus:-translate-y-6"
        >
          Image URL
        </label>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none 
        focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 
        text-center"
      >
        Submit
      </button>
    </form>
  );
}
