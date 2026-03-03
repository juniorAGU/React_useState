import React from 'react'

 function Header() {
  return (
    <header className='w-4/6 h-[100px] mx-auto  bg-indigo-300 shadow-[10px_10px_10px_gray]'>
        <nav className='w-full h-full'>
            <ul className='w-full h-full flex justify-around items-center'>
                <li>Home</li>
                <li>About</li>
                <li>Contact</li>
                <li>CheckOut</li>
            </ul>
        </nav>
    </header>
  )
}
export default Header