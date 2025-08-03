import React from 'react';
import './About.css'; // Create a CSS file for styling
const About = () => {
    return (
        <div className="about">
            <h1>About Us</h1>
            <p>
                At V.K. Electronics, we are dedicated to innovating the future of semiconductor technology. 
                With years of experience in the industry, we specialize in designing and manufacturing high-performance semiconductor chips 
                that power a wide range of applications, from consumer electronics to automotive systems.
            </p>
            <h2>Our Mission</h2>
            <p>
                Our mission is to provide cutting-edge semiconductor solutions that enhance the performance and efficiency of modern technology. 
                We strive to lead the industry through innovation, quality, and customer satisfaction.
            </p>
            <h2>Our Values</h2>
            <ul>
                <li>Innovation: We embrace new ideas and technologies to stay ahead in the industry.</li>
                <li>Quality: We are committed to delivering products that meet the highest standards.</li>
                <li>Customer Focus: Our customers are at the heart of everything we do.</li>
                <li>Integrity: We conduct our business with honesty and transparency.</li>
            </ul>
        </div>
    );
};
export default About;
