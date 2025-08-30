"use client"
import React, { useEffect } from 'react'
import Cart from './Cart'
import { fetchBooks } from './HomeRedux/Logic'
import { useSelector, useDispatch } from 'react-redux'
export default function CartHolder() {
  const dispatch = useDispatch();

  // dispatch(fetchBooks)

  const books = useSelector((state) => state.HomeReducer);
  const editStatus = useSelector((state) => state.EditReducer.editStatus); 
  const searchText = useSelector((state) => state.SearchReducer.searchText);
  useEffect(() => {
    console.log('Fetching books...')
    dispatch(fetchBooks)
  }, [dispatch])
  return (
    <div className='grid grid-cols-1 lg:grid-cols-4 gap-2 '>

      {
        // books.map((book) => (
        //   <Cart key={book.id} book={book}></Cart>
        // ))

        books.filter(book => book.name.toLowerCase().includes(searchText.toLowerCase())).map((book) => (
          <Cart key={book.id} book={book}></Cart>
        ))

      }
      </div>
  )
}
