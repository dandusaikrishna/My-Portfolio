import React from 'react';
import "../styles/About.css"
import { motion } from "framer-motion";
import ProfileImg from '../images/sai-krishna.jpg'

const About = () => {

  const horizontal ={
    x:0,
    opacity: 1,
    transition:{type: 'spring', duration: 2,bounce: 0.3}
  }

  return (
      <>
          <div  className="about" id='about'>
              <div className="container">
                  <motion.div initial={{x: '-100%', opacity: 0}} whileInView={horizontal} viewport={{ once: true }} className="heading">
                    <p className="heading-sub-text">Who I am</p>
                    <p className='heading-text'>About Me</p>
                  </motion.div>
                  <div className="split-about">
                    <motion.div initial={{x: '-100%', opacity: 0}} whileInView={horizontal} className="about-content">
                    <p>
    Hi, I'm Sai Krishna Dandu, a Backend Software Engineer with 1+ years of hands-on experience designing scalable APIs, distributed systems, and microservices across SaaS and analytics platforms.
  </p>
  <br />
  <p>
    I work with Python, Go, Django, FastAPI, Apache Kafka, MongoDB, PostgreSQL, and ClickHouse. My recent work includes fintech data pipelines and GIFT City payment workflows at Wealthy, event-driven email and analytics systems at Deepta AI, and SaaS backend services at GrayQuest.
  </p>
  <br />
  <p>
    I build production-grade systems with an emphasis on reliability, observability, security, and maintainable architecture. I have delivered RBAC for 10+ roles, distributed pipelines processing 5M+ events, and asynchronous workflows with robust retry mechanisms.
  </p>
  <br />
  <p>
    Beyond shipping software, I have solved 730+ LeetCode problems, earned 27+ badges, and mentored students in Data Structures and Algorithms at Smart Interviews.
  </p>
                    </motion.div>
                    <motion.div initial={{x: '50', opacity: 0}} whileInView={horizontal}  className='about-img'>
                        <img src={ProfileImg} alt="Sai Krishna Dandu" />
                    </motion.div>
                  </div>
              </div>
          </div>
      </>
  )
};

export default About;
