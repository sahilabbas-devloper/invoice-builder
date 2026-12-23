import React from 'react'
import { Link } from 'react-router-dom'
import { Typewriter } from "react-simple-typewriter"

const chips = ['Your logo', 'GST NO', 'Purchase & Sales']

const steps = [
    ['01', 'Add details', 'Select invoice type, logo, shop and client details.'],
    ['02', 'Add items', 'Enter Item name, price and Qty.'],
    ['03', 'Build Invoice', 'Your invoice is ready to view.'],
]

const rows = [['Item A', 2, 500], ['Item B', 1, 750]]

function Sheet({ className }) {
    const total = rows.reduce((sum, [, qty, price]) => sum + qty * price, 0)
    return (
        <div aria-hidden="true" className={`absolute w-56 sm:w-64 rounded-md bg-white p-4 text-[10px] text-gray-600 shadow-2xl ${className}`}>
            <div className='flex justify-between rounded bg-emerald-700 p-3 text-white'>
                <b className='text-xs'>InvoiceGen</b>
                <span className='tracking-widest'>INVOICE</span>
            </div>
            <div className='mt-3 flex justify-between'>
                <span><b className='text-gray-900'>Bill To</b><br />Client name<br />Address</span>
                <span className='text-right'>#10001<br />Sample</span>
            </div>
            <div className='mt-4 grid grid-cols-4 border-b border-gray-300 pb-1 font-bold text-gray-900'>
                <span className='col-span-2'>Item</span><span>Qty</span><span className='text-right'>Amount</span>
            </div>
            {rows.map(([name, qty, price]) => (
                <div key={name} className='grid grid-cols-4 border-b border-gray-100 py-2'>
                    <span className='col-span-2'>{name}</span><span>{qty}</span>
                    <span className='text-right'>₹{qty * price}</span>
                </div>
            ))}
            <div className='mt-6 flex justify-between rounded bg-emerald-700 px-3 py-2 font-bold text-white'>
                <span>Total</span><span>₹{total}</span>
            </div>
            <p className='mt-6 text-center'>Thank you</p>
        </div>
    )
}

const features = [
    ['Your logo', 'Add your shop logo to the invoice.'],
    ['Purchase & Sales', 'Choose Purchase Invoice or Sales Invoice.'],
    ['GST NO', 'Keep the client GST NO on the bill.'],
    ['Multiple items', 'Add items one by one with price and Qty.'],
]

const faqs = [
    ['How do I make an invoice?', 'Click Build Invoice, fill the details, add items and build.'],
    ['Can I add my own logo?', 'Yes, use Select Logo on the Purchase page.'],
    ['Which invoice types are there?', 'Purchase Invoice and Sales Invoice.'],
]

const links = ['Home', 'Purchase', 'View', 'Invoice']

const button = 'inline-block rounded-xl bg-emerald-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-emerald-600/30 transition hover:-translate-y-0.5 hover:bg-emerald-700'

function Home() {
    return (
        <main className='min-h-screen bg-white pt-16'>
            <section className='overflow-hidden bg-gradient-to-b from-emerald-50 to-white px-6 py-16 lg:py-20'>
                <div className='mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2'>
                    <div>
                        <p className='inline-block rounded-full border border-emerald-200 bg-white px-4 py-1.5 text-sm font-medium text-emerald-800'>(. .) users trustred 60k++</p>
                        <h1 className='mt-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl'>
                            Build your Invoice <br />
                            <span className='block min-h-[2.6em] text-emerald-600 sm:min-h-[1.3em]'>
                                <Typewriter
                                    words={[" just in 2 Minutes.", " Build up Bussiness.", " Grow up."]}
                                    loop={true} cursor cursorStyle="|"
                                    typeSpeed={100} deleteSpeed={100} delaySpeed={1600}
                                />
                            </span>
                        </h1>
                        <p className='mt-4 max-w-md text-lg text-slate-600'>useing bill feature and grow up your productivity.</p>
                        <Link to="/purchase" className={`mt-8 ${button}`}>Build Invoice</Link>
                        <ul className='mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-700'>
                            {chips.map((chip) => (
                                <li key={chip}><span className='mr-2 text-emerald-600'>&#10003;</span>{chip}</li>
                            ))}
                        </ul>
                    </div>

                    <div className='relative mx-auto h-[380px] w-full max-w-md rounded-[2rem] bg-emerald-100/70'>
                        <Sheet className='left-4 top-10 -rotate-6 opacity-70' />
                        <Sheet className='left-1/2 top-6 z-10 -translate-x-1/2 rotate-2' />
                    </div>
                </div>
            </section>

            <section className='mx-auto max-w-6xl px-6 py-16'>
                <p className='text-center text-2xl font-bold text-slate-900'>make your own Bussiness to Grow up.</p>
                <div className='mt-10 grid gap-6 md:grid-cols-3'>
                    {steps.map(([no, title, text]) => (
                        <div key={no} className='rounded-2xl border border-slate-200 p-6 transition hover:border-emerald-400 hover:shadow-lg'>
                            <span className='text-sm font-bold text-emerald-600'>{no}</span>
                            <h2 className='mt-2 text-lg font-bold text-slate-900'>{title}</h2>
                            <p className='mt-2 text-sm text-slate-600'>{text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className='bg-slate-50 px-6 py-16'>
                <div className='mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4'>
                    {features.map(([title, text]) => (
                        <div key={title} className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm'>
                            <span className='flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white'>&#10003;</span>
                            <h3 className='mt-4 font-bold text-slate-900'>{title}</h3>
                            <p className='mt-2 text-sm text-slate-600'>{text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className='mx-auto max-w-3xl px-6 py-16'>
                <h2 className='text-center text-2xl font-bold text-slate-900'>FAQ</h2>
                <div className='mt-8 flex flex-col gap-3'>
                    {faqs.map(([q, ans]) => (
                        <details key={q} className='rounded-xl border border-slate-200 p-5 open:border-emerald-300 open:bg-emerald-50'>
                            <summary className='cursor-pointer font-semibold text-slate-900'>{q}</summary>
                            <p className='mt-3 text-sm text-slate-600'>{ans}</p>
                        </details>
                    ))}
                </div>
            </section>

            <section className='px-6 pb-16'>
                <div className='mx-auto max-w-6xl rounded-3xl bg-emerald-900 px-6 py-12 text-center'>
                    <h2 className='text-2xl font-bold text-white md:text-3xl'>Build your Invoice</h2>
                    <Link to="/purchase" className='mt-6 inline-block rounded-xl bg-white px-8 py-3 font-semibold text-emerald-900 hover:bg-emerald-50'>Build Invoice</Link>
                </div>
            </section>

            <footer className='border-t border-slate-200 px-6 py-8'>
                <div className='mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row'>
                    <b className='text-lg text-slate-900'>InvoiceGen</b>
                    <nav className='flex gap-6 text-sm text-slate-600'>
                        {links.map((name) => (
                            <Link key={name} to={`/${name}`} className='hover:text-emerald-700'>{name}</Link>
                        ))}
                    </nav>
                    <p className='text-sm text-slate-500'>&copy; {new Date().getFullYear()} InvoiceGen</p>
                </div>
            </footer>
        </main>
    )
}

export default Home