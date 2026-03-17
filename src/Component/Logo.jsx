import React from 'react'
import myLogo from '../assets/SoulScript Logo.jpg';
function Logo({width = "150px" }) {
    return (
        <div>
            <img src={myLogo} alt="Soul Script Logo"  style={{ width }} />
        </div>
    )
}

export default Logo
