import React, { useEffect } from 'react'
import './NavBar.css'; // Assuming you have a CSS file for styling
import Logo from '../../assets/logo.png'; // Adjust the path as necessary
import search_icon from '../../assets/search_icon.svg'; // Adjust the path as necessary
import bell_icon from '../../assets/bell_icon.svg';
import profile_img from '../../assets/profile_img.png';
import caret_icon from '../../assets/caret_icon.svg'; // Adjust the path as necessary 
import { logout } from '../../firebase';



const NavBar = () => {

  const navRef = React.useRef();

  useEffect(() => {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        navRef.current.classList.add('nav_dark');
      } else {
        navRef.current.classList.remove('nav_dark');
      }
    })

    },[]);
    
  return (
    <div ref={navRef} className="NavBar">
      <div className='NavBar-left'> 
        <img src={Logo} alt="" />
        <ul>
          <li>Home</li>
          <li>TV SHows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse By Language</li>

        </ul>
      </div>
      <div className='NavBar-right'>
        <img src={search_icon} alt="" className='icons' />
        <p>Kids</p>
        <img src={bell_icon} alt="" className='icons' />
        <div className='NavBar-profile'>
          <img src={profile_img} alt="" className='profile'/>
          <img src={caret_icon} alt=""/>
          <div className="dropdown">
            <p onClick={()=>{logout()}}>
              Sign Out Of Netflix
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}


export default NavBar 