// @ts-nocheck

// @ts-ignore
import { useEffect, useState } from 'react';
// @ts-ignore
import Header from './componants/1-header/header';
// @ts-ignore
import About from './componants/2-about/about';
// @ts-ignore
import Content from './componants/3-content/content';
// @ts-ignore
import Contact from './componants/4-contact us/contact';
// @ts-ignore
import Footer from './componants/5-footer/FoOter';

function App() {

  useEffect(() => {
    window.addEventListener("scroll", () => {

      if (window.scrollY > 300) {
        setshowscroll(true);
      }
      else {

        setshowscroll(false);

      }

    })
  }, [])
  const [showscroll, setshowscroll] = useState();
  return (
    <div className='container' id='up'>

      <Header />
      <div className='divider' />
      <About />
      <div className='divider' />
      <Content />
      <div className='divider' />
      <Contact />
      <div className='divider' />
      <Footer />
      {
        <a style={{ opacity: showscroll ? 1 :  0 ,transition:"0.5s"}} href="#up">
          <button className='scrolltotop icon-chevron-up'>  </button>
        </a>
      

      }
    </div>
  )
}

export default App
