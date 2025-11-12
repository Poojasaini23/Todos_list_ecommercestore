import React from "react";
import "./Home.css";
import Navbar from "../../componants/Navbar/Navbar";
import header_banner from "../../assets/hero_banner.jpg";
import header_title from "../../assets/hero_title.png";
import play_button from "../../assets/play_icon.png";
import info_icon from "../../assets/info_icon.png";
import TitleCards from "../../componants/TitleCards/TitleCards";
import Footer from '../../componants/Footer/Footer';


const Home = () => {
  return (
    <div className='home'>
      <Navbar />

      <div className='hero'>
        <img src={header_banner} alt='' className='banner-img' />
        <div className='hero-caption'>
          <img src={header_title} alt='' className='caption-img' />
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa
            consequuntur deleniti nesciunt inventore quo ipsam et ullam
            veritatis rem quod?
          </p>
          <div className='hero-btns'>
            <button className='btn'>
              <img src={play_button} alt='' />
              Play
            </button>
            <button className='btn dark-btn'>
              <img src={info_icon} alt='' />
              More Info
            </button>
          </div>
          <TitleCards />
        </div>
      </div>

      <div className='more-cards'>
        <TitleCards title={"Blockbuster Movie"}/>
        <TitleCards title={"Only on Netflix"}/>
        <TitleCards title={"Upcoming"}/>
        <TitleCards title={"Top Pics for You"}/>
      </div>

      <Footer/>
    </div>
  );
};

export default Home;
