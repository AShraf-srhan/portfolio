// eslint-disable-next-line no-unused-vars
import React, { useEffect, useState } from "react";
import './header.css';

const Header = () => {
  const [ShowModal, setshowModal] = useState(false);
  const [theme, settheme] = useState(localStorage.getItem("currentmode") ?? "dark");
  useEffect(() => {
    if (theme === "light") {
      document.body.classList.remove("dark");
      document.body.classList.add("light");
    }
    else {
      document.body.classList.remove("light");
      document.body.classList.add("dark");
    }
  }, [theme])
  return (
    <header className="flex">
      <button onClick={() => {
        setshowModal(true);
      }} className="menu icon-menu flex" />
      <div />
      <nav>
        <ul className="flex">
          <li><a href="">About</a></li>
          <li><a href="">Article</a></li>
          <li><a href="">Projects</a></li>
          <li><a href="">Speacking</a></li>
          <li><a href="">Contact</a></li>
        </ul>

      </nav>
      <button onClick={() => {
        // send value to localStorage
        localStorage.setItem("currentmode", theme === "dark" ? "light" : "dark");

        // get value from localstorage
        settheme(localStorage.getItem("currentmode"));

      }} className="mode flex" >
        {theme ==="dark" ? (<span className="mode flex icon-moon"></span>) : (<span className="mode flex icon-sun"></span>) }
      </button>

      {ShowModal && (
        <div className="fixed">

          <ul className="model">
            <li>
              <button className="icon-x" onClick={() => {
                setshowModal(false);
              }} />
            </li>
            <li><a href="">About </a></li>
            <li><a href="">Articles</a></li>
            <li><a href=""> Speacking</a></li>
            <li><a href=""> projects</a></li>
            <li><a href=""> Uses</a></li>
          </ul>
        </div>
      )

      }

    </header>
  )
}
export default Header;