import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Gk = () => {
    const [user, setuser] = useState([])
    const [ids, setids] = useState("")




    const [userName, setuserName] = useState()
    const [date, setdate] = useState()
    const [description, setdescription] = useState()
    const [particulars, setparticulars] = useState()
    const [size, setsize] = useState()
    const [amount, setamount] = useState()
    const [payable, setpayable] = useState()
    const [repayable, setrepayable] = useState()


    useEffect(() => {

        const Res = async () => {
            const deta = await axios.get('http://localhost:3000/api/admin/craeteuser')
            setuser(deta.data.Allusers)
        }
        Res()
    },
        [])
    const getid = (r) => {
        setids(r._id)
        setuserName(r.userName)
        setdate(r.date)
        setdescription(r.description)
        setparticulars(r.particulars)
        setsize(r.size)
        setamount(r.amount)
        setpayable(r.payable)
        setrepayable(r.repayable)

    }

    const edited = async (g) => {
        g.preventDefault()
        await axios.patch(`http://localhost:3000/api/admin/${ids}`, { userName, date, description, particulars, size, amount, payable, repayable })

        setuserName('')
        setdescription('')
        setdate('')
        setparticulars('')
        setsize('')
        setamount('');
        setpayable("");
        setrepayable('')
    }


    return (
        <div className='bg-slate-900 flex flex-col h-screen w-screen '>
            <div className='h-[50vh]  w-full bg-slate-500'>
                {
                    user.map((r, _id) => (
                        <div key={_id}>
                            <div className='text-white flex text-2xl font-mono pl-2.5 items-center  gap-5  '>
                                <p className='capitalize w-[30vw] border border-slate-900 py-0.5 px-2 '>
                                    {r.userName}
                                </p>
                                <p className='capitalize  border border-slate-900 py-0.5 px-2 w-[22vw]'>
                                    {r.date}
                                </p>
                                <p className='capitalize w-fit border border-slate-900 py-0.5 px-2'>
                                    {r.description}
                                </p>
                                <p className='capitalize w-fit border border-slate-900 py-0.5 px-2'>
                                    {r.particulars}
                                </p>
                                <p className='capitalize w-fit border border-slate-900 py-0.5 px-2'>
                                    {r.size}
                                </p>
                                <p className='capitalize w-fit border border-slate-900 py-0.5 px-2'>
                                    {r.amount}
                                </p>
                                <p className='capitalize w-fit border border-slate-900 py-0.5 px-2'>
                                    {r.payable}
                                </p>
                                <p className='capitalize w-fit border border-slate-900 py-0.5 px-2'>
                                    {r.repayable}
                                </p>
                                <button className='text-xl text-amber-500 border border-lime-400 py-0.5 px-3 mt-2 hover:bg-lime-600 hover:text-black hover:scale-105 transition-all duration-200 active:text-teal-400 active:bg-slate-50' onClick={() => { getid(r) }}>Edit</button>
                            </div>


                        </div>
                    ))
                }
            </div>


            <form className='h-fit w-fit text-white bg-slate-800 border border-amber-400 flex text-2xl items-center justify-center py-5 px-6 ' action="" onSubmit={edited}>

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
    )
}

export default Gk