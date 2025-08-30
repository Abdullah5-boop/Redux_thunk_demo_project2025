import { SET_SEARCH_TEXT } from "./ActionType";
const searchInitialState = {
    searchText:""
}
function SearchReducer(state = searchInitialState, action) {
    switch (action.type) {
        case SET_SEARCH_TEXT:
            return { ...state, searchText: action.payload };
        default:
            return state;
    }   
}
export default SearchReducer;