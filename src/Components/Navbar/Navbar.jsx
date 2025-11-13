import React from 'react';
import NavLinks from './NavLinks';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {' '}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{' '}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className=" dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <NavLinks></NavLinks>
          </ul>
        </div>
        <a className=" text-xl">MAT Classroom</a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="px-1">
          <NavLinks></NavLinks>
        </ul>
      </div>

      {/* // dropdown */}
      <div className="navbar-end">
        <div className='flex justify-center items-center gap-5'>
          <ThemeToggle></ThemeToggle>
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className=" rounded-field">
              <img
                src={
                  // user?.photoURL ||
                  'https://img.icons8.com/?size=160&id=114015&format=png'
                }
                className="h-11 w-11 border-2 border-orange-400 rounded-full object-cover  cursor-pointer"
                alt="User"
              />
            </div>
            <ul
              tabIndex="-1"
              className="menu dropdown-content bg-base-200 rounded-box z-1 mt-4 w-52 p-2 shadow-sm cursor-pointer"
            >
              <li>
                <a>Item 1</a>
              </li>
              <li>
                <a>Item 2</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
