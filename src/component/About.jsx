import React from "react";
import { motion } from "framer-motion";
import "./About.css";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">

        {/* LEFT */}
        <motion.div
          className="about-left"
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>About Me:-</h2>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          className="about-right"
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p>
           “Full-stack web developer skilled in HTML, CSS, JavaScript, React, and Node.js. Passionate about building responsive 
           applications and continuously improving problem-solving skills with Python and DSA.”
          </p>

          <p>
            I enjoy turning complex ideas into simple, beautiful, and functional
            digital experiences using modern technologies.
          </p>
        </motion.div>

        {/* <motion.footer className="footer"
        initial={{y: 100, opacity: 0}}
        whileInView={{y: 0, opacity: 1}}
        transition={{duration: 1, delay: 0.3}}
        viewport={{once: false, margin: "-100px"}}>

            <h2>Let's Build Something Amazing</h2>

        </motion.footer> */}

      </div>
    </section>
  );
};

export default About;