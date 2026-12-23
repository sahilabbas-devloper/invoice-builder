import React, { useState } from 'react'
import { useContext } from 'react'
import { billContext } from '../Context/invoice.js'
import { Link } from 'react-router-dom'

const card = 'rounded-2xl border border-emerald-100 bg-white p-5 md:p-6 shadow-sm'
const heading = 'mb-4 text-lg font-bold text-emerald-950'
const field = 'w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none transition focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100'
const label = 'mb-1.5 block text-sm font-semibold text-gray-700'

function Purchase() {

  const { setbilldata, setitems } = useContext(billContext)

  const [num, setnum] = useState(0)

  const number = () => {
    setnum(prev => prev + 1)
  }

  const handleclick = () => {
    number();
    additem();
  }

  const [invoice, setinvoie] = useState('')

  const [Preview, setPreview] = useState(null)
  const [itemname, setitemname] = useState('')
  const [price, setprice] = useState('')
  const [Qty, setQty] = useState('')

  const [yourname, setyourname] = useState('')
  const [addrss, setaddress] = useState('')
  const [date, setdate] = useState('')

  const [clintname, setclintname] = useState('')
  const [clintaddrss, setclintaddress] = useState('')
  const [clintgstno, setclintgstno] = useState('')

  const invoicenum = Math.floor(10000 + Math.random() * 90000);

  const addbilldata = () => {
    setbilldata({ Preview, yourname, addrss, date, clintname, clintaddrss, clintgstno, invoicenum, invoice })
  }

  const additem = () => {
    const item = {
      name: itemname,
      price: price,
      Qty: Qty
    };

    setitems(prev => [...prev, item]);
    setitemname('');
    setprice('');
    setQty('');
  };

  return (
    <main className='min-h-screen bg-emerald-50/60 pt-16'>
      <div className='mx-auto flex max-w-5xl flex-col gap-5 px-4 py-8'>

        {/* Invoice type and logo */}
        <section className={`${card} grid items-end gap-5 md:grid-cols-2`}>
          <select aria-label='Select invoice type' className={`${field} font-bold`}
            onChange={(e) => setinvoie(e.target.value)}
          >
            <option value="">Select invoice type</option>
            <option value="Purchase">Purchase Invoice</option>
            <option value="Sales">Sales Invoice</option>
          </select>

          <div>
            <label htmlFor="logo" className={label}>Select Logo </label>
            <div className='flex items-center gap-3'>
              {Preview && (
                <img src={Preview} alt="" className='h-12 w-12 rounded-lg border border-emerald-100 object-contain' />
              )}
              <input id="logo" type="file" accept="image/*"
                className='w-full cursor-pointer rounded-lg border border-dashed border-emerald-300 bg-emerald-50 p-2 text-sm text-gray-600 file:mr-3 file:rounded-md file:border-0 file:bg-emerald-700 file:px-3 file:py-1.5 file:font-semibold file:text-white'
                onChange={(e) => {
                  const selected = e.target.files[0]
                  if (!selected) return
                  setPreview(URL.createObjectURL(selected))
                }}
              />
            </div>
          </div>
        </section>

        {/* Your / From */}
        <div className='grid gap-5 md:grid-cols-2'>
          <section className={card}>
            <h2 className={heading}>Your</h2>
            <div className='flex flex-col gap-3'>
              <input type="name" className={field} placeholder='shope name' required
                onChange={(e) => setyourname(e.target.value)} />
              <input type="address" className={field} placeholder='address' required
                onChange={(e) => setaddress(e.target.value)} />
              <input type="date" className={field} required
                onChange={(e) => setdate(e.target.value)} />
            </div>
          </section>

          <section className={card}>
            <h2 className={heading}>From</h2>
            <div className='flex flex-col gap-3'>
              <input type="name" className={field} placeholder='name' required
                onChange={(e) => setclintname(e.target.value)} />
              <input type="address" className={field} placeholder='address' required
                onChange={(e) => setclintaddress(e.target.value)} />
              <input type="text" className={field} placeholder='GST NO' required
                onChange={(e) => setclintgstno(e.target.value)} />
            </div>
          </section>
        </div>

        {/* Items */}
        <section className={card}>
          <div className='grid items-end gap-4 md:grid-cols-[2fr_1fr_1fr_auto]'>
            <div>
              <label htmlFor="itemname" className={label}>Item name</label>
              <input id="itemname" type="text" placeholder='Item name' value={itemname} required className={field}
                onChange={(e) => setitemname(e.target.value)} />
            </div>
            <div>
              <label htmlFor="price" className={label}>Item price</label>
              <input id="price" type="text" inputMode="decimal" placeholder='price' value={price} required className={field}
                onChange={(e) => setprice(e.target.value)} />
            </div>
            <div>
              <label htmlFor="qty" className={label}>Item Qty</label>
              <input id="qty" type="text" inputMode="numeric" placeholder='Qty' value={Qty} required className={field}
                onChange={(e) => setQty(e.target.value)} />
            </div>
            <button type="button" onClick={handleclick}
              className='h-[42px] rounded-lg bg-emerald-700 px-5 text-sm font-semibold text-white shadow hover:bg-emerald-800'>
              ADD ITEMS
            </button>
          </div>
          <p className='mt-4 inline-block rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-semibold text-emerald-800'>
            item ADD {num}
          </p>
        </section>

        <div className='flex justify-end'>
          <Link to="/invoice" onClick={addbilldata}
            className='w-full rounded-full bg-gradient-to-r from-emerald-800 to-green-600 px-10 py-3 text-center font-semibold text-white shadow-lg hover:brightness-110 md:w-auto'>
            build invoice
          </Link>
        </div>

      </div>
    </main>
  )
}

export default Purchase