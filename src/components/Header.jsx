
import { useState } from "react";
import { Link } from "react-router-dom";


function Header() {

  const [open, setopen] = useState(false)
  
  const toggle = () => {
    if (open == false) {
      setopen(true)
    } else {
      setopen(false)
    }
  }
  return (
    <div>
      <section className='w-full h-14 p-4 flex gap-55 md:gap-170 z-50 bg-white shadow-lg fixed items-center'>
        <div>
          <div className='flex items-center'>
            <img className='md:w-full md:max-w-10 w-full max-w-6   h-auto object-cover md:ml-5  mix-blend-darken' src="https://cdn-icons-png.flaticon.com/512/6953/6953015.png" alt="" />
            <h1 className=' text-md md:text-xl font-semibold'>InvoiceGen</h1>
          </div>
        </div>


        <button className='text-2xl font-bold md:hidden block'
          onClick={toggle}
        >&#9776;</button>
        <nav className='md:text-md gap-3 hidden md:block text-md font-semibold text-gray-700   md:gap-15 '>
          <Link to="/Home" className=' hover:text-green-600 mr-10'>Home</Link>
          <Link to="/Purchase" className=' hover:text-green-600 mr-10'>Purchase</Link>
          <Link to="/View" className=' hover:text-green-600 mr-10'>View</Link>
          <Link to="/Invoice" className=' hover:text-green-600'>Invoice</Link>
        </nav>

        



      </section>
      
          <nav
  className={`
    w-full fixed z-10 top-0
    bg-white md:hidden
    transition-all duration-300 ease-in-out
    ${open
      ? "translate-y-14 opacity-100"
      : "-translate-y-full opacity-0 pointer-events-none"
    }
    flex flex-col gap-3 p-4
    text-md font-bold text-gray-700
  `}
>
  <Link to="/Home"    className="hover:text-green-600 border-b py-2">Home</Link>
  <Link to="/Purchase" className="hover:text-green-600 border-b py-2">Purchase</Link>
  <Link to="/View"    className="hover:text-green-600 border-b py-2">View</Link>
  <Link to="/Invoice" className="hover:text-green-600 border-b py-2">Invoice</Link>
</nav>


    </div>
  )
}

export default Header