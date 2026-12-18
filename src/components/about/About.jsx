import React from 'react'
import './about.css'
import CV from '../../assets/agent_cv.pdf'
import Info from './info'

const About = () => {
  return (
    <section className="about section" id="about">
        <h2 className="section_title">About Me</h2>
        <span className="section_subtitle">My introduction</span>

        <div className="about_container container grid">
            <div className="about_data">
                <Info />
                <p className="about_description">
                    I'm a software engineer with over a year of professional front-end development experience. Currently, I focus on building AI agents, multi-agent systems, and LLM-powered applications using technologies such as LangChain, LangGraph, RAG, and MCP, I enjoy building end-to-end AI solutions that combine intelligent automation with user experiences.
                </p>

                <div className="about_button_container">
                    <a download="agent_cv.pdf" href={CV} className="button button--flex about_button">
                        Download CV
                        <i className="uil uil-file-download-alt button_icon"></i>
                    </a>
                </div>

            </div>
        </div>
    </section>
  )
}

export default About
