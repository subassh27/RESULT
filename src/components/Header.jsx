import React from 'react'
import logo from '../assets/logo.png'

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-left">
        <img src={logo} alt="Crescent logo" className="logo" />
      </div>
      <div className="header-right">
        <div className="top-box">Designed and Developed By: MasterSoft Copyright © 2022.</div>
      </div>
    </header>
  )
}
