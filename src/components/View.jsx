import { useState } from 'react'
import axios from "axios"
import html2pdf from "html2pdf.js"

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL, timeout: 15000 })

const rupee = (value) => `₹${Number(value || 0).toLocaleString('en-IN')}`

const fetchInvoice = async (data) => {
  const result = await api.get('/api/invoice/Recive', { params: { data } })
  if (result.data === 'invoice is not found.') throw new Error('not-found')
  return result.data
}

const errorText = (error) => {
  if (error.message === 'not-found' || error.response?.data === 'invoice is not found.') {
    return 'No invoice found with this number. Check the number and try again.'
  }
  if (error.code === 'ECONNABORTED') return 'The server took too long to respond. Please try again.'
  if (!error.response) return 'Could not reach the server. Check your internet connection.'
  return 'Something went wrong on the server. Please try again.'
}

const cell = 'border-b border-[#e2e8f0] px-1 sm:px-3 py-2.5'

const Spinner = () => (
  <span className='w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin' />
)

const Skeleton = () => (
  <div role='status' aria-label='Loading invoice' className='mx-auto w-full max-w-[794px] rounded-xl bg-white p-6 sm:p-10 shadow animate-pulse space-y-4'>
    <div className='h-12 w-1/3 rounded bg-slate-200' />
    <div className='h-24 rounded bg-slate-100' />
    {[1, 2, 3, 4, 5].map((n) => <div key={n} className='h-8 rounded bg-slate-200' />)}
  </div>
)

const Party = ({ title, name, lines }) => (
  <div className='break-words rounded-lg bg-[#f8fafc] p-3 sm:p-4'>
    <p className='mb-1 text-[11px] font-bold tracking-widest text-[#047857]'>{title}</p>
    <h3 className='text-base font-bold'>{name}</h3>
    {lines.map((line, i) => <p key={i} className='text-[#475569]'>{line}</p>)}
  </div>
)

const Row = ({ label, value }) => (
  <div className='flex justify-between gap-4 px-3 py-1.5 text-[#475569]'>
    <span>{label}</span>
    <span className='font-semibold text-[#0f172a]'>{value}</span>
  </div>
)

function View() {
  const [data, setdata] = useState('')
  const [res, setres] = useState(null)
  const [loading, setLoading] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const [error, setError] = useState('')

  const getdata = async (e) => {
    e.preventDefault()
    if (!data.trim()) return setError('Enter an invoice number first.')
    setLoading(true)
    setError('')
    setres(null)
    try {
      setres(await fetchInvoice(data.trim()))
      setdata('')
    } catch (err) {
      console.error(err)
      setError(errorText(err))
    } finally {
      setLoading(false)
    }
  }

  const pdfdomload = async () => {
    setDownloading(true)
    setError('')
    try {
      await html2pdf().set({
        margin: 8,
        filename: `invoice-${res.invoicenumber}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, windowWidth: 1024 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { avoid: 'tr' },
      }).from(document.getElementById('yourinvoice')).save()
    } catch (err) {
      console.error(err)
      setError('Could not create the PDF. Please try again.')
    } finally {
      setDownloading(false)
    }
  }

  return (
    <main className='min-h-screen w-full bg-slate-100 pt-16'>
      <div className='mx-auto flex max-w-[826px] flex-col gap-4 px-3 py-6 sm:px-4'>

        <div className='rounded-xl border border-slate-200 bg-white p-4 shadow-sm'>
          <form onSubmit={getdata} className='flex gap-2'>
            <input
              type='text'
              aria-label='Invoice number'
              placeholder='Invoice number'
              value={data}
              onChange={(e) => setdata(e.target.value)}
              className='h-11 min-w-0 flex-1 rounded-lg border border-slate-300 px-4 text-sm outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100'
            />
            <button type='submit' disabled={loading} className='flex h-11 items-center gap-2 rounded-lg bg-emerald-700 px-6 text-sm font-semibold text-white hover:bg-emerald-800 active:scale-95 disabled:opacity-70'>
              {loading && <Spinner />}
              Find
            </button>
          </form>
          {error && <p role='alert' className='mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700'>{error}</p>}
        </div>

        {!res && !loading && (
          <div className='rounded-xl border-2 border-dashed border-slate-300 px-6 py-20 text-center text-slate-500'>
            <p className='text-4xl'>🧾</p>
            <p className='mt-3'>Enter an invoice number to see the bill.</p>
          </div>
        )}
        {loading && <Skeleton />}

        {res && (
          <>
            <button onClick={pdfdomload} disabled={downloading} className='flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-6 text-sm font-semibold text-white active:scale-95 disabled:opacity-70 sm:w-auto sm:self-end'>
              {downloading && <Spinner />}
              {downloading ? 'Preparing PDF...' : 'Download PDF'}
            </button>

            <div className='overflow-hidden rounded-xl shadow-lg'>
              {/* hex colors: html2canvas Tailwind v4 ke oklch colors nahi padhta */}
              <article id='yourinvoice' style={{ fontFamily: 'Arial' }} className='w-full border-t-8 border-[#047857] bg-[#ffffff] p-4 text-xs text-[#0f172a] sm:p-10 sm:text-sm'>
                <div className='flex items-start justify-between gap-3 border-b border-[#e2e8f0] pb-5'>
                  <div className='min-w-0 break-words'>
                    <img src='/logo.png' alt='logo' className='mb-2 h-auto w-20' />
                    <h3 className='text-xl font-bold'>{res.invoice}</h3>
                    <p className='text-[#64748b]'>{res.invoicetype}</p>
                  </div>
                  <div className='min-w-0 break-all text-right'>
                    <h2 className='mb-2 text-xl font-bold text-[#047857] sm:text-3xl'>TAX INVOICE</h2>
                    <p><b>Invoice No:</b> {res.invoicenumber}</p>
                    <p><b>Date:</b> {res.date}</p>
                  </div>
                </div>

                <div className='grid grid-cols-2 gap-3 py-5'>
                  <Party title='Bill From' name={res.sellername} lines={[res.selleraddress]} />
                  <Party title='Bill To' name={res.buyername} lines={[res.buyeraddress, res.buyergstno && `GST No: ${res.buyergstno}`]} />
                </div>

                <table className='w-full table-fixed border-collapse text-[11px] sm:text-sm'>
                  <thead>
                    <tr className='bg-[#047857] text-right text-[#ffffff]'>
                      <th className='w-[10%] px-1 py-2.5 text-center sm:px-3'>#</th>
                      <th className='w-[36%] px-1 py-2.5 text-left sm:px-3'>Item</th>
                      <th className='px-1 py-2.5 sm:px-3'>Price</th>
                      <th className='w-[12%] px-1 py-2.5 sm:px-3'>Qty</th>
                      <th className='px-1 py-2.5 sm:px-3'>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {res.items?.map((item, i) => (
                      <tr key={i} className={`break-all text-right ${i % 2 ? 'bg-[#f8fafc]' : ''}`}>
                        <td className={`${cell} text-center`}>{i + 1}</td>
                        <td className={`${cell} text-left font-semibold`}>{item.itemname}</td>
                        <td className={cell}>{rupee(item.itemprice)}</td>
                        <td className={cell}>{item.itemqty}</td>
                        <td className={cell}>{rupee(Number(item.itemqty) * Number(item.itemprice))}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className='ml-auto mt-4 w-full sm:w-80'>
                  <Row label='Subtotal' value={rupee(res.subtotal)} />
                  <Row label='GST (18%)' value={rupee(res.gst)} />
                  <Row label='Discount' value={rupee(res.discount)} />
                  <div className='mt-2 flex justify-between gap-4 rounded-lg bg-[#ecfdf5] px-3 py-3 text-lg font-bold text-[#065f46]'>
                    <span>Grand Total</span>
                    <span>{rupee(res.total)}</span>
                  </div>
                </div>

                <div className='flex items-end justify-between gap-4 pt-10'>
                  <p className='text-[#64748b]'>Please pay the invoice before the due date.<br />Thank you for your business!</p>
                  <p className='mt-12 border-t border-[#0f172a] pt-1 text-center'>Authorised Signatory</p>
                </div>
              </article>
            </div>
          </>
        )}
      </div>
    </main>
  )
}

export default View