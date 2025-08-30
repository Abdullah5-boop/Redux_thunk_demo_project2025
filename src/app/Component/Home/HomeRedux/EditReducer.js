import {CLEAR_EDIT, UPDATE_BOOK} from "./ActionType";
const editInitialState = {
    id: 0,
    name: "",
    author: "",
    price: 0,
    publishDate: "",
    imgUrl: "",
    editStatus: false,
    searchText:""

}
const temp = {
    id: 0,
    name: "",
    author: "",
    price: 0,
    publishDate: "",
    imgUrl: "",
    editStatus: false,
      searchText:""

}
function EditReducer(state = editInitialState, action) {
    switch (action.type) {
        case UPDATE_BOOK:
            return {  ...action.payload, editStatus: true };
     
        case CLEAR_EDIT:
            return { ...temp};
        default:
            return state;
    }

}
export default EditReducer;