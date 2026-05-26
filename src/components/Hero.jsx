import React from 'react';
import swiggy from "../images/swiggy.webp";
import Zomato from "../images/Zomato.webp";
import KFC from "../images/kfc_png.webp";

const Hero = () => {
  return (
    <div className='Hero'>

      {/* Left Section */}
      <div className='left'>

        <span className='title'>
          TASTE THE BEST KFC CHICKEN.
        </span>

        <p>
          Kentucky Fried Chicken (KFC), founded by Harland Sanders in
          1930, is a globally recognized fast-food chain renowned for
          its signature fried chicken, which is seasoned with a secret
          blend of 11 herbs and spices developed by Sanders himself.
        </p>

        <div className="btns">
          <button className='btn1'>ORDER NOW</button>
          <button className='btn2'>KFC CHICKEN</button>
        </div>

        <div className='social'>

          <span className='social-1'>
            Also Available on
          </span>

          <div className='social-icons'>
            <img src={swiggy} alt="Swiggy" />
            <img src={Zomato} alt="Zomato" />
          </div>

        </div>

      </div>

      {/* Right Section */}
      <div className='right'>
        <img src={KFC} alt="KFC Chicken" />
      </div>

    </div>
  );
};

export default Hero;