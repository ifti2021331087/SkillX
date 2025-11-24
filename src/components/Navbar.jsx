import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../provider/AuthProvider";

const Navbar = () => {
  const { user, userSignOut } = useContext(AuthContext);
  // console.log(user);
  // console.log(user.email);
  const links = (
    <>
      <li><NavLink to="/tutors" className="text-sm font-bold">Find tutors</NavLink></li>
      <li><NavLink to="/becomeTutor" className="text-sm font-bold">Become a tutor</NavLink></li>
      <li><NavLink className="text-sm font-bold">My Tutorials</NavLink></li>
      <li><NavLink to="/myTutors" className="text-sm font-bold">My booked tutors</NavLink></li>
    </>
  );


  return (
    <div className="navbar bg-base-100 shadow-sm">

      {/* LEFT SIDE */}
      <div className="navbar-start">
        {/* Mobile Dropdown */}
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>

          {/* MOBILE MENU */}
          <ul tabIndex={-1} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow">
            {links}
          </ul>
        </div>

        <NavLink to="/" className="text-xl font-bold">SkillX</NavLink>
      </div>

      {/* CENTER LINKS */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>

      {/* RIGHT SIDE — AVATAR DROPDOWN */}
      {
        user && user?.email ?
          <div className="navbar-end">
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                <div className="w-10 rounded-full">
                  <img
                    alt="User avatar"
                    src={user.photoURL}
                  />
                </div>
              </div>

              <ul
                tabIndex={-1}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow"
              >
                <li>
                  <a className="justify-between">
                    Profile
                    <span className="badge">New</span>
                  </a>
                </li>
                <li><a>Settings</a></li>
                <li><a onClick={userSignOut}>Logout</a></li>
              </ul>
            </div>
          </div>
          :
          <div className="navbar-end">
            <NavLink to="/auth/signIn" className="btn btn-info text-shadow-blue-700" >Sign In</NavLink>
          </div>

      }

    </div>
  );
};

export default Navbar;
