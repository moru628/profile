import React from "react";
import './social.css'

const Social = () => {
    return (
        <div className="home_social">
            <a href="https://github.com/moru628/docbooker-frontend" className="home_social-icon" target="_blank" rel="noopener noreferrer">
                <i className="uil uil-github"></i>
            </a>
            <a href="https://github.com/moru628/data-analyst-agent.git" className="home_social-icon" target="_blank" rel="noopener noreferrer">
                <i className="uil uil-github"></i>
            </a>
            {/* <a href="https://github.com/moru628/NOMNOM.git" className="home_social-icon" target="_blank" rel="noopener noreferrer">
                <i className="uil uil-github"></i>
            </a>
            <a href="https://github.com/moru628/plandi" className="home_social-icon" target="_blank" rel="noopener noreferrer">
                <i className="uil uil-github"></i>
            </a> */}
        </div>
    )
}

export default Social