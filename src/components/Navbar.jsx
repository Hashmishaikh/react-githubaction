import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
    return (
        <nav className='navbar'>
            <div className='brand'>logo</div>
            <div>
                <ul className='nav-menu'>
                    <NavLink to="/" className={({ isActive }) =>
                        isActive ? "active-color" : "black-color"
                    }>Home</NavLink>
                    <li><a href='#project'>Project</a></li>
                    <NavLink className={({ isActive }) =>
                        isActive ? "active-color" : "black-color"
                    } to="/about">About</NavLink>
                </ul>
            </div>
        </nav>
    )
}

export default Navbar