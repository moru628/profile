import React, { useEffect, useState } from "react";
import "./header.css"

const Header = () => {
    const [Toggle, showMenu] = useState(false)
    const [activeNav, setActiveNav] = useState("#home");

    useEffect(() => {
        const sections = ["home", "about", "tripmate", "dataanalyst", "ipainfree", "mes", "contact"]
            .map((id) => document.getElementById(id))
            .filter(Boolean);
        let frame = null;

        const updateActiveNav = () => {
            frame = null;
            // Track the section at the center of the visible content area.
            const header = document.querySelector('.header');
            const headerBounds = header?.getBoundingClientRect();
            const visibleTop = headerBounds?.top === 0 ? headerBounds.bottom : 0;
            const visibleBottom = headerBounds && headerBounds.top > 0
                ? headerBounds.top : window.innerHeight;
            const activationPoint = (visibleTop + visibleBottom) / 2;
            let current = sections[0];

            sections.forEach((section) => {
                if (section.getBoundingClientRect().top <= activationPoint) {
                    current = section;
                }
            });

            // The last section can be too short to reach the top of the viewport.
            if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
                current = sections[sections.length - 1];
            }
            if (current) setActiveNav(`#${current.id}`);
        };

        const scheduleUpdate = () => {
            if (frame === null) frame = requestAnimationFrame(updateActiveNav);
        };

        updateActiveNav();
        window.addEventListener("scroll", scheduleUpdate, { passive: true });
        window.addEventListener("resize", scheduleUpdate);
        return () => {
            window.removeEventListener("scroll", scheduleUpdate);
            window.removeEventListener("resize", scheduleUpdate);
            if (frame !== null) cancelAnimationFrame(frame);
        };
    }, []);
    return (
       <header className="header">
            <nav className="nav container">
                <a href="index.html" className="nav_logo">Moru</a>

                <div className={Toggle ? "nav_menu show-menu" : "nav_menu"}>
                    <ul className="nav_list grid">
                        <li className="nav_item">
                            <a href="#home" onClick={() => setActiveNav("#home")} 
                               className={activeNav === "#home" ? "nav_link active-link" : "nav_link"}>
                                <i className="uil uil-estate nav_icon"></i>
                                Home
                            </a>
                        </li>

                        <li className="nav_item">
                            <a href="#about"  onClick={() => setActiveNav("#about")} 
                               className={activeNav === "#about" ? "nav_link active-link" : "nav_link"}>
                                <i className="uil uil-user nav_icon"></i>
                                About
                            </a>
                        </li>

                        <li className="nav_item">
                            <a href="#tripmate"  onClick={() => { setActiveNav("#tripmate"); showMenu(false); }}
                               className={activeNav === "#tripmate" ? "nav_link active-link" : "nav_link"}>
                                <i className="uil uil-user nav_icon"></i>
                                TripMate
                            </a>
                        </li>

                        <li className="nav_item">
                            <a href="#dataanalyst"  onClick={() => { setActiveNav("#dataanalyst"); showMenu(false); }}
                               className={activeNav === "#dataanalyst" ? "nav_link active-link" : "nav_link"}>
                                <i className="uil uil-user nav_icon"></i>
                                DataAnalyst
                            </a>
                        </li>

                        <li className="nav_item">
                            <a href="#ipainfree" onClick={() => { setActiveNav('#ipainfree'); showMenu(false); }}
                               className={activeNav === '#ipainfree' ? 'nav_link active-link' : 'nav_link'}>
                                <i className="uil uil-apps nav_icon"></i>
                                iPainfree
                            </a>
                        </li>
                        <li className="nav_item">
                            <a href="#mes" onClick={() => { setActiveNav('#mes'); showMenu(false); }}
                               className={activeNav === '#mes' ? 'nav_link active-link' : 'nav_link'}>
                                <i className="uil uil-apps nav_icon"></i>
                                MES/LIMS
                            </a>
                        </li>
                        <li className="nav_item">
                            <a href="#contact" onClick={() => setActiveNav("#contact")} 
                               className={activeNav === "#contact" ? "nav_link active-link" : "nav_link"}>
                                <i className="uil uil-message nav_icon"></i>
                                Contact
                            </a>
                        </li>
                    </ul>
                    <i className="uil uil-times nav_close" onClick={()=>showMenu(!Toggle)}></i>
                </div>
                <div className="nav_toggle" onClick={()=> showMenu(!Toggle)}>
                    <i className="uil uil-apps"></i>
                </div>
            </nav>
       </header>
    )
}

export default Header

