import React, { useState } from 'react'
import axios from "axios"

import Gk from './Pages/Gk'
const App = () => {

  const [userName, setuserName] = useState('')
  const [date, setdate] = useState('')
  const [description, setdescription] = useState('')
  const [particulars, setparticulars] = useState('')
  const [size, setsize] = useState('')
  const [amount, setamount] = useState('')
  const [payable, setpayable] = useState('')
  const [repayable, setrepayable] = useState('')

  const Submit = async (r) => {
    r.preventDefault();


    setuserName('')
    setdescription('')
    setdate('')
    setparticulars('')
    setsize('')
    setamount('');
    setpayable("");
    setrepayable('')
    try {

      const data = await axios.post("http://localhost:3000/api/admin/craeteuser", {
        userName, date, description, particulars, size, amount, payable, repayable
      })

      console.log(data)


    } catch (error) {

      alert(error)

    }

  }
  return (
    <div className='h-fit w-screen bg-zinc-800 flex flex-col justify-start items-center'>
      <div className=' flex justify-start items-start h-fit m-10 w-fit'>
        <form className='h-fit w-fit text-white bg-slate-800 border border-amber-400 flex text-2xl flex-col items-center justify-center py-5 px-6 ' action="" onSubmit={Submit}>

          <input className='text-white border border-amber-300 p-2 rounded-xl mb-2 hover:border-teal-300 hover:text-green-200 font-mono capitalize' type="text" placeholder='userName' value={userName} onChange={(r) => { setuserName(r.target.value) }} />
          <input className='text-white border border-amber-300 p-2 rounded-xl mb-2 hover:border-teal-300 hover:text-green-200 font-mono capitalize' type="date" placeholder='date' value={date} onChange={(r) => { setdate(r.target.value) }} />
          <input className='text-white border border-amber-300 p-2 rounded-xl mb-2 hover:border-teal-300 hover:text-green-200 font-mono capitalize' type="text" placeholder='description' value={description} onChange={(r) => { setdescription(r.target.value) }} />
          <input className='text-white border border-amber-300 p-2 rounded-xl mb-2 hover:border-teal-300 hover:text-green-200 font-mono capitalize' type="text" placeholder='particulars' value={particulars} onChange={(r) => { setparticulars(r.target.value) }} />
         <div>
           <input className='text-white border border-amber-300 p-2 rounded-xl mb-2 hover:border-teal-300 hover:text-green-200 font-mono capitalize' type="text" placeholder='size' value={size} onChange={(r) => { setsize(r.target.value) }} />
          <input className='text-white border border-amber-300 p-2 rounded-xl mb-2 hover:border-teal-300 hover:text-green-200 font-mono capitalize' type="number" placeholder='amount' value={amount} onChange={(r) => { setamount(r.target.value) }} />
          <input className='text-white border border-amber-300 p-2 rounded-xl mb-2 hover:border-teal-300 hover:text-green-200 font-mono capitalize' type="number" placeholder='payable' value={payable} onChange={(r) => { setpayable(r.target.value) }} />
          <input className='text-white border border-amber-300 p-2 rounded-xl mb-2 hover:border-teal-300 hover:text-green-200 font-mono capitalize' type="number" placeholder='repayable' value={repayable} onChange={(r) => { setrepayable(r.target.value) }} />
         </div>

          <input className='text-xl mb-5 text-amber-500 border border-lime-400 py-0.5 px-3 mt-2 hover:bg-lime-600 hover:text-black rounded transition-all duration-200 active:text-teal-400 active:bg-slate-900 active:scale-105' type="submit" placeholder='submit' />



        </form>
      </div>

      <div>
        <Gk />
      </div>
    </div>
  )
}

export default App