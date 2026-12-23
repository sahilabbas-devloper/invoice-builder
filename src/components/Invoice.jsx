import { useContext, useState } from 'react'
import { billContext } from '../Context/invoice'
import axios from "axios"
import html2pdf from "html2pdf.js"
const BASE_URL = import.meta.env.VITE_API_URL;

const designs = {
  Modern: {
    header: 'bg-[#047857] text-[#ffffff] px-12 py-8',
    title: 'text-[#ffffff]',
    accent: 'text-[#047857]',
    th: 'bg-[#047857] text-[#ffffff] border-[#047857]',
    td: 'border-b border-[#e5e7eb]',
    total: 'bg-[#047857] text-[#ffffff]',
  },
  Classic: {
    header: 'mx-12 mt-10 border-b-4 border-double border-[#111827] pb-5 text-[#111827]',
    title: 'text-[#111827]',
    accent: 'text-[#111827]',
    th: 'border border-[#111827] bg-[#f3f4f6] text-[#111827]',
    td: 'border border-[#111827]',
    total: 'border-2 border-[#111827] text-[#111827]',
  },
  Minimal: {
    header: 'mx-12 mt-10 border-b border-[#e5e7eb] pb-6 text-[#374151]',
    title: 'text-[#9ca3af]',
    accent: 'text-[#6b7280]',
    th: 'border-b-2 border-[#111827] text-[#111827]',
    td: 'border-b border-[#f3f4f6]',
    total: 'border-t-2 border-[#111827] text-[#111827]',
  },
}

function Invoice() {

  const { billdata, items } = useContext(billContext)
  const [disamt, setdisamt] = useState(0)
  const [Loading, setLoading] = useState(false)
  const [design, setdesign] = useState('Modern')

  const subtotal = items.reduce((total, item) => {
    return total + item.price * item.Qty
  }, 0)

  const gstamount = subtotal * 18 / 100
  const totalamt = subtotal + gstamount
  const discount = Math.floor(totalamt * disamt / 100)
  const totalamount = Math.floor(totalamt - discount)

  const pdfdomload = () => {
    const ele = document.getElementById("invoice")
    const option = {
      fileame: "invoice-PDF",
      img: {
        type: "jpeg", quality: 0.98
      },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "mm", formet: "a4", orientation: "portrait" },
    }
    html2pdf().set(option).from(ele).
      save()
  }

  const senddata = async (e) => {
    e?.preventDefault()
    setLoading(true)

    try {
      const res = await axios.post(`${BASE_URL}/api/invoice/Send`,
        {
          billdata,
          items,
          subtotal,
          gstamount,
          discount,
          totalamount,
        }
      )
      alert(res.data)
    } catch (error) {
      console.log("axios error", error)
    } finally {
      setLoading(false)
    }
  }

  const handle = () => {
    senddata();
    pdfdomload();
  }

  const theme = designs[design]
  const head = `mb-2 text-[11px] font-bold tracking-widest ${theme.accent}`
  const th = `px-3 py-3 font-bold ${theme.th}`
  const td = `px-3 py-3 align-top ${theme.td}`
  const line = 'flex justify-between px-3 py-1.5'

  return (
    <main className='min-h-screen bg-gray-100 pt-16'>
      <div className='flex flex-wrap justify-center gap-3 px-4 pt-8'>
        {Object.keys(designs).map((name) => (
          <button key={name} type='button' onClick={() => setdesign(name)} aria-pressed={design === name}
            className={`rounded-lg border-2 bg-white px-6 py-2 text-sm font-semibold ${design === name ? 'border-emerald-700 text-emerald-700' : 'border-gray-200 text-gray-600'}`}>
            {name}
          </button>
        ))}
      </div>

      <div className='overflow-x-auto px-4 py-8'>
        <div className='mx-auto w-max shadow-xl'>

          {/* Only hex colors inside #invoice, so that html2canvas can read them */}
          <div id='invoice' style={{ width: '794px', minHeight: '1120px', boxSizing: 'border-box', fontFamily: design === 'Classic' ? 'Georgia, serif' : 'Arial' }}
            className='flex flex-col bg-[#ffffff] text-[13px] text-[#374151]'>

            <div className={`flex items-center justify-between ${theme.header}`}>
              <div className='flex items-center gap-4'>
                {billdata.Preview && <img className='h-16 w-16 rounded bg-[#ffffff] object-contain p-1' src={billdata.Preview} alt="logo" />}
                <div>
                  <h2 className='text-2xl font-bold'>{billdata.yourname}</h2>
                  <p>invoice for bussinesss</p>
                </div>
              </div>
              <div className='text-right'>
                <h1 className={`text-4xl font-bold tracking-wide ${theme.title}`}>INVOICE</h1>
                <p className='mt-2 font-semibold'>NO. {billdata.invoicenum}</p>
                <p>{billdata.invoice}</p>
              </div>
            </div>

            <div className='flex flex-1 flex-col px-12 pb-10'>
              <div className='grid grid-cols-2 gap-10 py-8'>
                <div>
                  <h3 className={head}>From :</h3>
                  <p className='text-base font-bold text-[#111827]'>{billdata.yourname}</p>
                  <p>{billdata.addrss}</p>
                  <p>{billdata.date}</p>
                </div>
                <div>
                  <h3 className={head}>TO :</h3>
                  <p className='text-base font-bold text-[#111827]'>{billdata.clintname}</p>
                  <p>{billdata.clintaddrss}</p>
                  <p>{billdata.clintgstno}</p>
                </div>
              </div>

              <table className='w-full border-collapse'>
                <thead>
                  <tr>
                    <th className={`w-12 text-left ${th}`}>#</th>
                    <th className={`text-left ${th}`}>Items</th>
                    <th className={`w-28 text-right ${th}`}>Price</th>
                    <th className={`w-24 text-right ${th}`}>Quantity</th>
                    <th className={`w-32 text-right ${th}`}>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {items?.map((item, i) => (
                    <tr key={i}>
                      <td className={td}>{i + 1}</td>
                      <td className={`font-semibold text-[#111827] ${td}`}>{item.name}</td>
                      <td className={`text-right ${td}`}>₹{item.price}</td>
                      <td className={`text-right ${td}`}>{item.Qty}</td>
                      <td className={`text-right font-semibold ${td}`}>₹{Number(item.Qty) * Number(item.price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className='ml-auto mt-6 w-72'>
                <div className={line}><span>subtotal</span><span>₹{subtotal}</span></div>
                <div className={line}><span>GST(18%)</span><span>₹{gstamount}</span></div>
                <div className={line}>
                  <span>discount%</span>
                  <span>
                    <input type="text" value={disamt} aria-label='discount%'
                      className='w-10 text-right outline-none'
                      onChange={(e) => setdisamt(e.target.value)} />%
                  </span>
                </div>
                <div className={`mt-2 flex justify-between px-3 py-3 text-lg font-bold ${theme.total}`}>
                  <span>total</span><span>₹{totalamount}</span>
                </div>
              </div>

              <div className='mt-auto pt-10'>
                <div className='ml-auto w-48 border-t border-[#111827] pt-2 text-center text-[12px]'>Authorised Signatory</div>
                <div className='mt-6 border-t border-[#e5e7eb] pt-4 text-center text-[12px] text-[#6b7280]'>
                  <p>Plese pay the invoice before the date.let us know if you have any Question.</p>
                  <p className='mt-1'>closer to comany sucessfull invoice.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='flex justify-center pb-10'>
        <button
          className='h-11 rounded-lg bg-emerald-700 px-10 font-semibold text-white shadow-lg hover:bg-emerald-800 disabled:opacity-60'
          onClick={handle}
          disabled={Loading}
        >
          DomloadPDF
        </button>
      </div>

      {Loading && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40'>
          <div className='h-14 w-14 animate-spin rounded-full border-4 border-white border-t-transparent' />
        </div>
      )}
    </main>
  )
}

export default Invoice