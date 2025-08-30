import {LOAD_BOOKS,CLEAR_EDIT} from "./ActionType";
import { updateBook } from "./Action";

import { createBook } from "./Action";
export const fetchBooks = async (dispatch, state) => {
    const res = await fetch("http://localhost:3000/books");
    const data = await res.json();
console.log('logic line 7 ',data);
    dispatch({
        type: LOAD_BOOKS,
        payload: data
    })
}

export const createBooks = (data) => {
    return (dispatch, getState) => {
        fetch("http://localhost:3000/books", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
            .then(res => {
                res.json()
                if (res.ok) {
                    dispatch(createBook(data))

                }
            })

            .catch(err => {
                console.error("Error creating book:", err);
            });
    };
};

export const DeleteBook = (id) => {
   
    return (dispatch, getState) => {
        fetch(`http://localhost:3000/books/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json"
            },
        })
            .then(res => {
                if (res.ok) {
                    console.log("book deleted ")
                    dispatch({
                        type: 'DELETE_BOOK',
                        payload: id
                    });

                } else {
                    console.error("Error deleting book:", res.statusText);
                }
            })
            .catch(err => {
                console.error("Error deleting book:", err);
            });
    };

}


export const updateBookServerLogic = (book) => {
    return (dispatch, getState) => {
        fetch(`http://localhost:3000/books/${book.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(book)
        })
            .then(res => {
                if (res.ok) {
                    res.json().then(updatedBook => {
                        console.log("Book updated:",  );
                        
                        dispatch(updateBook(book))
                        dispatch({ type: CLEAR_EDIT });

                    });
                } else {
                    console.error("Error updating book:", res.statusText);
                }
            })
            .catch(err => {
                console.error("Error updating book:", err);
            });
    };
}


