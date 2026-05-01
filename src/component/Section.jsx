import React, { useRef, useEffect, useState } from "react";
import "./section.css";
import { motion } from "framer-motion";


const images = [
  "https://picsum.photos/300/400?random=1",
  "https://picsum.photos/300/400?random=2",
  "https://picsum.photos/300/400?random=3",
  "https://picsum.photos/300/400?random=4",
  "https://picsum.photos/300/400?random=5",
  "https://picsum.photos/300/400?random=6",
  "https://picsum.photos/300/400?random=7",
  "https://picsum.photos/300/400?random=8",
  "https://picsum.photos/300/400?random=9",
  "https://picsum.photos/300/400?random=10",
  "https://picsum.photos/300/400?random=11",
  "https://picsum.photos/300/400?random=12",
  "https://picsum.photos/300/400?random=13",
  "https://picsum.photos/300/400?random=14",
  "https://picsum.photos/300/400?random=15",
  "https://picsum.photos/300/400?random=16",
  "https://picsum.photos/300/400?random=17",
  "https://picsum.photos/300/400?random=18",
  "https://picsum.photos/300/400?random=19",
  "https://picsum.photos/300/400?random=20",
  "https://picsum.photos/300/400?random=21",
  "https://picsum.photos/300/400?random=22",
  "https://picsum.photos/300/400?random=23",
  "https://picsum.photos/300/400?random=24",
  "https://picsum.photos/300/400?random=25"
];

// 🔁 duplicate for seamless loop
const loopImages = [...images, ...images];

//star
const statsData = [
  { number: "01+", label: "Years Experience" },
  { number: "10+", label: "Projects Built" },
  { number: "100%", label: "Passion Driven" }
];

const Section = () => {
  const sliderRef = useRef(null);

  useEffect(() => {
    let animation;

    const autoScroll = () => {
      if (!sliderRef.current) return;

      sliderRef.current.scrollLeft += 0.5;

      // 🔁 loop reset
      if (
        sliderRef.current.scrollLeft >=
        sliderRef.current.scrollWidth / 2
      ) {
        sliderRef.current.scrollLeft = 0;
      }

      animation = requestAnimationFrame(autoScroll);
    };

    autoScroll();

    return () => cancelAnimationFrame(animation);
  }, []);

 

  return (
    <div>
    <div className="gallery-container">
      <div className="gallery-box">
        <div className="slider" ref={sliderRef}>
          {loopImages.map((img, i) => (
            <div className="card" key={i}>
              <img src={img} alt="" />
            </div>
          ))}
        </div>
      </div>
      
    </div>
    {/* New Section  */}
    <motion.div className="info-section">
      <h2 className="heading">Crafting Digital Experiences 🚀</h2>
      <p className="subtext">
        I bulid modern, responsive and high-performance web application
        using React and latest technologies.
      </p>
      <motion.div className="stats">
        {statsData.map((item, index)=>(
          <motion.div className="stat-box" key={index}>
            <h3>{item.number}</h3>
            <p>{item.label}</p>
          </motion.div>
        ))}
      </motion.div>
      <button className="cta-btn">View My Work</button>
    </motion.div>
   
   

    
    </div>
  );
};

export default Section;