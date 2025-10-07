// @ts-ignore
// eslint-disable-next-line no-unused-vars
import React from "react";
import './contact.css';
import { useForm, ValidationError } from '@formspree/react';
import Lottie from "lottie-react";
import doneAnimation from '../../animation/done.json';
import contactAnimation from '../../animation/contactUs.json';

const Contact = () => {
  const [state, handleSubmit] = useForm("mwpkbqry");
  return (

    <section className="contact-us">
      {/* title (head) */}
      <h1 className="title">
        <span className="icon-checkmark-outline"></span>
        Contact  Us
      </h1>
      <p className="sub-title">Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus sit nisi magnam minus saepe repellendus!</p>

      <div style={{ justifyContent: "space-between" }} className="flex">
        {/* form part */}
        <form action="" className="" onSubmit={handleSubmit} >
          <div className="flex form-leftsection">
            <label htmlFor="email">
              Email Address
            </label>
            <input type="email" id="email" name="email" required placeholder="Email Address" autoComplete="off" />
            <ValidationError
              prefix="Email"
              field="email"
              errors={state.errors}
            />
          </div>
          <div className="flex form-leftsection">
            {/* <label htmlFor="selection">
              selection 

            </label>
            <input type="text" id="email" name="select" required placeholder="selection" autoComplete="off" />
            <ValidationError
              prefix="select"
              field="select"
              errors={state.errors}
            /> */}
            {/* <label htmlFor="select">Select package</label>

            <select name="select" id="select">
              <option value="first">packages</option>
              <option value="second package">second package</option>
              <option value="third package">third package</option>
              <option value="forth package">forth package</option>
            </select> */}
            
          </div>

          <div className="flex form-rightsection">
            <label htmlFor="massege">Your Massege</label>
            <textarea name="message" id="massege" required placeholder="enter your massege" >

            </textarea>
            <ValidationError
              prefix="Message"
              field="message"
              errors={state.errors}
            />
          </div>

          <button type="submit" disabled={state.submitting} className="submit">{state.submitting ? "submiting..." : "submit"}</button>
          {state.succeeded && (
            <p className="flex" style={{ fontSize: "18px", marginTop: "1.7rem" }}>
              <Lottie loop={false} style={{ height: 35 }} animationData={doneAnimation} />
              your message has been sent succesfully</p>
          )}
        </form>

        {/* animation part */}
        <div className="animation">
          <Lottie className="contact-animation" style={{ height: 400 }} animationData={contactAnimation} />

        </div>
      </div>
    </section>
  )
}
export default Contact;