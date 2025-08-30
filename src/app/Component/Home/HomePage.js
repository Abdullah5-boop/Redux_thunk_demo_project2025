import React from 'react'
import CartHolder from './CartHolder'
// import Form from './Form'
import MainCart from './MainCart'
import NavBar from './Nav/NavBar'
export default function HomePage() {

  return (
    <div >
      <NavBar></NavBar>
      <div className='grid grid-cols-1 lg:grid-cols-8  h-screen gap-4 p-5 '>
        <div className=' col-span-6'>
          <CartHolder></CartHolder>
        </div>

        <div className='  col-span-2'>

          {/* <Form></Form> */}
          <MainCart></MainCart>
        </div>
      </div>
    </div>
  )
}
