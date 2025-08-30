"use client"
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { searchBooks } from "../HomeRedux/Action";

export default function NavBar() {
    const [text, setText] = useState("");
    const [recommendation, setRecommendation] = useState("");
    const [cross, setCross] = useState(true);
    const dispatch = useDispatch();
    const store = useSelector((state) => state.HomeReducer);

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(searchBooks(text)); // trigger search when pressing Search button
        setRecommendation(""); // close dropdown after submitting
    }

    const handleOptionClick = (name) => {
        setText(name);
        setRecommendation(""); // hide dropdown after selecting
    }
    console.log(cross)

    return (
        <div className='w-full p-4 bg-blue-500 text-white relative'>
            <form
                onSubmit={handleSubmit}
                className="w-full lg:w-1/2 mx-auto bg-white p-4 rounded-lg "
            >
                <div className="relative">
                    <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                        <svg
                            className="w-4 h-4 text-black"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 20 20"
                        >
                            <path
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                            />
                        </svg>
                    </div>
                    <input
                        type="search"
                        id="default-search"
                        className="block w-full p-4 ps-10 text-sm text-black border border-gray-300 rounded-lg bg-white focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Search Mockups, Logos..."
                        value={text}
                        onChange={(e) => {
                            setText(e.target.value);
                            setRecommendation(e.target.value);
                        }}
                    />
                    {
                        cross ?
                            <button type="submit"  onClick={() => setCross(false)}
                                className="text-white absolute end-2.5 bottom-2.5 bg-blue-700 hover:bg-blue-800 
                                   focus:ring-4 focus:outline-none focus:ring-blue-300 
                                   font-medium rounded-lg text-sm px-4 py-2" >
                                Search </button> :
                            <button type="submit"  onClick={() => {setCross(true); setRecommendation(""); setText("")}}
                                className="text-white absolute end-2.5 bottom-2.5 bg-blue-700 hover:bg-blue-800 
                                   focus:ring-4 focus:outline-none focus:ring-blue-300 
                                   font-medium rounded-lg text-sm px-4 py-2" >
                                remove </button>


                    }



                </div>
            </form>

            {recommendation && (
                <div className='bg-white w-1/2 absolute mx-auto left-0 right-0 rounded-xl shadow-lg'>
                    {store
                        .filter(book =>
                            book.name.toLowerCase().includes(recommendation.toLowerCase())
                        )
                        .map((book) => (
                            <div
                                key={book.id}
                                onClick={() => handleOptionClick(book.name)}
                                className='bg-white text-black font-bold p-2 m-2 rounded  
                                           border-gray-300 hover:bg-gray-100 cursor-pointer'
                            >
                                {book.name}
                            </div>
                        ))
                    }
                </div>
            )}
        </div>
    )
}
