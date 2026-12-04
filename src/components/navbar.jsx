import React from 'react'
import ThemeSwap from './ThemeSwap'
import { Gem, Bubbles, Clover, BotMessageSquare, Pointer, Wifi } from 'lucide-react'
import { NavLink } from 'react-router'

const navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
            <Gem />
          </div>
          <ul
            tabIndex={-1}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
            <li>
              <NavLink to="/">Homepage</NavLink>
            </li>
            <li>
              <NavLink to="/about">About</NavLink>
            </li>
          </ul>
        </div>

        {/* Tambahan ikon dari kode teman */}
        <div className="hidden md:flex items-center gap-1 ml-1">
          <button className="btn btn-ghost btn-circle btn-sm">
            <Wifi />
          </button>
          <button className="btn btn-ghost btn-circle btn-sm">
            <Pointer />
          </button>
          <button className="btn btn-ghost btn-circle btn-sm">
            <BotMessageSquare />
          </button>
        </div>
      </div>

      <div className="navbar-center flex items-center gap-2">
        <a className="btn btn-ghost text-xl">SEVENTEEN</a>

        {/* Tambahan menu navigasi tengah dari kode teman */}
        <ul className="menu menu-horizontal px-1 hidden lg:flex">
          <li><button>Item 1</button></li>
          <li>
            <details>
              <summary>Parent</summary>
              <ul className="p-2 bg-base-100 w-40 z-1 rounded-box shadow">
                <li>
                  <NavLink to="/">Homepage</NavLink>
                </li>
                <li>
                  <NavLink to="/about">About</NavLink>
                </li>
              </ul>
            </details>
          </li>
          <li><button>Item 3</button></li>
        </ul>
      </div>

      <div className="navbar-end gap-2">
        {/* Tambahan input Search dari kode teman */}
        <input
          type="text"
          placeholder="Search"
          className="input input-sm lg:input-md w-32 sm:w-48 lg:w-auto"
        />
        <button className="btn btn-ghost btn-circle">
          <Clover />
        </button>
        <button className="btn btn-ghost btn-circle">
          <div className="indicator">
            <Bubbles />
            <span className="badge badge-xs badge-primary indicator-item"></span>
          </div>
        </button>
        <ThemeSwap />
      </div>
    </div>
  )
}

export default navbar