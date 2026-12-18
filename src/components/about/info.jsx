import React from 'react'

const info = () => {
  return (
    <div className="about_info grid">
        <div className="about_box">
            <i className='bx bx-briefcase-alt about_icon' aria-hidden="true"></i>
            <h3 className="about_title">Experience</h3>
            <span className="about_subtitle">1+ Years</span>
            <span className="about_subtitle">Front-end Development</span>
        </div>

        <div className="about_box">
            <i className='bx bx-brain about_icon' aria-hidden="true"></i>
            <h3 className="about_title">AI Projects</h3>
            <span className="about_subtitle">2 Projects</span>
            <span className="about_subtitle">End-to-End AI Applications</span>
        </div>

        <div className="about_box">
            <i className='bx bxs-graduation about_icon' aria-hidden="true"></i>
            <h3 className="about_title">Education</h3>
            <span className="about_subtitle">MSc Degree</span>
            <span className="about_subtitle">Trinity College Dublin</span>
        </div>
    </div>
  )
}

export default info
