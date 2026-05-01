import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import './Hero.css'
import Navbar from './Navbar'

const Hero = () => {
    const heroRef = useRef(null)
    const revealRef = useRef(null)

    useEffect(()=>{
        const hero = heroRef.current
        const reveal = revealRef.current

        let mouseX = 0
        let mouseY = 0
        let x = 0
        let y = 0
        let visible = false

        const animate = () =>{
            x += (mouseX - x)*0.05
            y += (mouseY - y)*0.05

            reveal.style.setProperty('--x', `${x}px`)
            reveal.style.setProperty('--y', `${y}px`)

            requestAnimationFrame(animate)
        }

        animate()

        const move = (e) =>{
            const rect = hero.getBoundingClientRect()
            mouseX = e.clientX - rect.left 
            mouseY = e.clientY - rect.top 

            if(!visible) {
                visible = true
                reveal.classList.add('active')
            }
        }

        const leave = ()=>{
            visible = false
            reveal.classList.remove('active')
        }

        hero.addEventListener('mousemove', move)
        hero.addEventListener('mouseleave', leave)

        return ()=>{
            hero.removeEventListener('mousemove', move)
            hero.removeEventListener('mouseleave', leave)
        }
    }, [])

    const container = {
        hidden: {},
        visible: {
            transition: {staggerChildren: 0.2},
        },
    }

    const item = {
        hidden: {opacity: 0, y: 50},
        visible: {opacity: 1, y: 0, transition: {type: 'spring', stiffness: 70, damping: 12}},
    }

    const navbarVariant = {
        hidden: {opacity: 0, y: -100},
        visible: {opacity: 1, y: 0, transition: {type: 'spring', stiffness: 80, damping: 14}},
    }
  return (
    <div className='hero' ref={heroRef}>
        <motion.div variants={navbarVariant} initial='hidden' animate="visible">
            <Navbar/>
        </motion.div>

        <motion.div className='hero-content' variants={container} initial="hidden" animate="visible">
            <motion.div className='left' variants={item}>
                <h1 className='st-title'>
                    I BUILD MODERN WEBSITES <br/>
                    <span>PERFORMANCE AND BEAUTY WORK TOGETHER</span>
                </h1>
              
            </motion.div>
            <motion.div className='right' variants={item}>
                
                <h4 className='des'>"I build apps that go beyond aesthetics- <br/>
                telling stories, evoking emotion, and feeling truly alive."</h4>
              

                
            </motion.div>
        </motion.div>

        <div className='fire-reveal' ref={revealRef}></div>
      
    </div>
  )
}

export default Hero
