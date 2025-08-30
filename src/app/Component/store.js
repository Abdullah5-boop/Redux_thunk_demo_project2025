"use client";
import { createStore,applyMiddleware,compose  } from "redux";
import { composeWithDevTools } from "redux-devtools-extension";
import rootReducer from "./rootReducer";
import { thunk } from "redux-thunk";

// Only enable Redux DevTools in the browser
const middleware = [thunk];
const enhancer =
   typeof window !== "undefined"
    ? composeWithDevTools(applyMiddleware(...middleware))
    : compose(applyMiddleware(...middleware));

// Create the store
const store = createStore(rootReducer, enhancer);

export default store;



// "use client";
// import { createStore, applyMiddleware } from "redux";
// import thunk from "redux-thunk";
// import { composeWithDevTools } from "redux-devtools-extension";
// import rootReducer from "./rootReducer";

// // Middleware array
// const middleware = [thunk];

// // Proper enhancer handling
// let enhancer;

// if (typeof window !== "undefined") {
//   enhancer = composeWithDevTools(applyMiddleware(...middleware));
// } else {
//   enhancer = applyMiddleware(...middleware);
// }

// // Create the store
// const store = createStore(rootReducer, enhancer);

// export default store;
