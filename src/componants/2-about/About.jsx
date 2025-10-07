// @ts-nocheck
// eslint-disable-next-line no-unused-vars
import React from "react";
import './about.css';
import Lottie from "lottie-react";
import developerAnimation from '../../animation/developer.json';
import { useRef } from "react";
import { motion } from "framer-motion"
const About = ()=>{ 
  const lottieref = useRef();
  return(

    <section className="hero flex">
      <div className="left-section">
        <div className="parent-avatar flex">
          <motion.img
          initial={{scale:0}}
          animate={{scale:1.1}}
          transition={{damping:6,type:"spring",stiffness:100}}
          src="/public/profile.jpg" className="avatar" alt="" />
          <div className="icon-checkmark-outline"></div>
        </div>
        <motion.h1
        initial={{opacity:0}}
        animate = {{opacity:1}}
        transtion = {{duration:10}}
        className="title">
          Ashraf Mohamed Abdelhamed  
          </motion.h1>
        <p className="sub-title"> I'm a passionate frontend developer with a strong foundation in react.js and modern web technologies. With a keen eye for design and usability, I specialize in creating dynamic, responsive, and user-friendly web applications that deliver exceptional user experiences.

What I Bring to the Table:

Proficient in react, JavaScript, HTML5, CSS3, and tailwind css.
<br />

Hands-on experience with building components, routing, and state management in react.

Skilled in integrating APIs, optimizing performance, and implementing clean, reusable code.
<br />
Familiarity with modern tools and frameworks like Bootstrap, Tailwind CSS, and Git.
<br />
My Approach:

I believe in crafting code that's not only functional but also elegant and maintainable.
<br />
Collaborating with teams, embracing challenges, and staying updated with the latest trends in frontend development keep me motivated and innovative.
<br />
What's Next?
<br />
I'm excited to contribute to impactful projects, learn from seasoned professionals, and grow in a dynamic environment. Let's connect and build</p>
        <div className="social-icons flex">
          <div><a className="icon icon-twitter" href=""></a></div> 
          <div><a className="icon icon-instagram" href=""></a></div>
          <div><a className="icon icon-github" href=""></a></div>
          <div><a className="icon icon-linkedin" href="https://www.linkedin.com/in/ashraf-mohamed-9250a9235?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app "></a></div>
        </div>
      </div>
      <div className="right-section animation ">
        <Lottie 
          // https://lottiereact.com/
          lottieRef={lottieref}
        onLoadedImages={() => {
          lottieref.current.setSpeed(0.5)
        }}
        animationData={developerAnimation} />

      </div>
    </section>
  )
}
export default About;