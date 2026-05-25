import "./Services.css"
import { FaCode, FaPalette, FaLaptopCode } from "react-icons/fa";

function Services(){

  return(
    <div className="services" id="serv">

      <div className="title">
        <h2>Services</h2>
      </div>

      <div className="services-container">

        <div className="service-card">
          <FaCode className="service-icon"/>
          <h3>Frontend Development</h3>
          <p>I build modern and interactive websites using React, HTML, CSS, JavaScript, Node.Js, Php, MySql and Next.js.</p>
        </div>

        
        <div className="service-card">
          <FaLaptopCode className="service-icon"/>
          <h3>Backend Development</h3>
          <p>I build secure and scalable backend systems, APIs, and database-driven applications to deliver smooth and efficient web experiences.</p>
        </div>

      </div>

    </div>
  )

}

export default Services;