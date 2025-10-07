// eslint-disable-next-line no-unused-vars
import React, { useState } from "react";
import './content.css';
import { myprojects } from "./myproject";
import { AnimatePresence, motion } from "framer-motion";
// import {Link} from 'react-router-dom'

const Content = () => {
  const [currentActive, setcurrentActive] = useState("all");
  const [arr, setarr] = useState(myprojects);
  const handelclick = (buttoncategory) => {
    setcurrentActive(buttoncategory);
    //  filter the array
    const newarray = myprojects.filter((item) => {
      const innerarr = item.category.filter((myitem) => {
        return myitem === buttoncategory

      })

      return innerarr[0] === buttoncategory;
    })

    setarr(newarray);

  }
  return (

    <main className="flex">
      <section className="left-section flex  ">
        {/* ========================= */}

        <button onClick={() => {
              handelclick("project")
        }} className={currentActive === "project" ? "active" : null}>All Projects</button>

        {/* ========================= */}

        <button onClick={() => {
          handelclick("react")

        }} className={currentActive === "react" ? "active" : null}>React Js</button>

        {/* ========================= */}
        <button onClick={() => {
          handelclick("css")

        }} className={currentActive === "css" ? "active" : null}>HTML & CSS</button>

        {/* ========================= */}

        <button onClick={() => {
          handelclick("bootstrap")

        }} className={currentActive === "bootstrap" ? "active" : null}>bootstrap</button>

        {/* ========================= */}

        <button onClick={() => {
          handelclick("ui")

        }} className={currentActive === "ui" ? "active" : null}>UI UX</button>

      </section>

      <section className=" flex  right-section">

        <AnimatePresence>
          {arr.map((item) => {
            return (
              <motion.article
                layout
                initial={{ transform: "scale(0)" }}
                animate={{ transform: "scale(1)" }}
                transition={{type:"spring",damping:8,stiffness:40}}
                key={item.imgpath} className="card">
                <img width={266} src={item.imgpath} alt="" />
                <div style={{ width: "266px" }} className="card-box">
                  <h1 className="title">{item.projecttitle}</h1>
                  <p className="sub-title">{item.projectsub}</p>
                  <div className="card-box-icon flex">
                    <div className="flex icons">
                      <div className="icon-link"></div>
                      <div className="icon-github"></div>
                    </div>
                    <a href={item.linkpath} className=" card-link flex">more <span className="icon-arrow-right" style={{ alignSelf: "end" }} ></span></a>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </AnimatePresence>

      </section>
    </main>
  )
}
export default Content;