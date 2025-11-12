import React from "react";

const Footer = () => {
  return (
    <footer className="contact" id="contact">
        <div className="contact-container">
            <div className="contact-box Professional-details">
                <div className="btn-box">
                    <a href="https://www.linkedin.com/in/amith-medisetty-3479192b1?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" className="bt"> Linked-In </a>
                </div>
            </div>
            <div className="contact-box details">
                <div className="contact-details"><i className="bx bxl-gmail"></i><span>amithmedisetty@gmail.com</span></div>
                <div className="contact-details"><i className="bx bx-phone"></i><span>+91 83093 95326</span></div>
            </div>
        </div>
    </footer>
  );
};

export default Footer;
