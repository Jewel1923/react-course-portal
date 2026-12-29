import React from 'react';
import { NavLink } from 'react-router-dom';

import './Header.css'

const Header = () => {
    return (
        <div className='background'>
            {/* navigation bar */}

            <nav className="d-flex justify-content-between">
                <span className="fw-bold fs-1 text-light company-name">Fluent</span>
                <span>
                    <NavLink to="/home" className="Nav_link"
                        activeClassName="activeRoute"
                        activeStyle={{ color: 'Orange' }}>Home</NavLink>
                    <NavLink to="/about" className="Nav_link"
                        activeClassName="activeRoute"
                        activeStyle={{ color: 'orange' }}>About</NavLink>
                    <NavLink to="/support" className="Nav_link"
                        activeClassName="activeRoute"
                        activeStyle={{ color: 'orange' }}>Support</NavLink>
                    <NavLink to="/show" className="Nav_link"
                        activeClassName="activeRoute"
                        activeStyle={{ color: 'Orange' }}>Courses</NavLink>

                </span>


            </nav>


        </div >
    );
};

export default Header;