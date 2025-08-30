'use client'

import { combineReducers } from "redux"
import HomeReducer from "./Home/HomeRedux/HomeReducer";
import EditReducer from "./Home/HomeRedux/EditReducer";
import SearchReducer from "./Home/HomeRedux/SearchReducer";
const rootReducer = combineReducers({
    HomeReducer: HomeReducer,
    EditReducer: EditReducer,
    SearchReducer: SearchReducer
    //   add_payment:paymentReducer // ✅ this must be a valid reducer function
});

export default rootReducer;