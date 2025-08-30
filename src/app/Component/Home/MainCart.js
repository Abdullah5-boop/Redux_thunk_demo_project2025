"use client"

import Form from './Form'
import { useSelector } from 'react-redux'
import FormTwo from './FormTwo'
export default function MainCart() {
    const data = useSelector((state) => state.EditReducer);
    const editStatus = data.editStatus;
  return (
    <div>
        {
            editStatus ? <FormTwo></FormTwo> :  <Form></Form>
        }
        
         
    </div>
  )
}
