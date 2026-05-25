import "./About.css";
import Me2 from "../../assets/images/WhatsApp image 2026-05-24 at 01.38.19.jpeg";
import Skills from "./Skills";


function About() {
    return (
        <div className="about" id="about">
            <div className="about-content">
                <div className="text">
                    <div className="title2">
                        <h1>About Me</h1>
                    </div>
                    <div className="parag">
                        <p>Hi, I’m Ritik — a passionate Full Stack Developer who enjoys building complete web applications from frontend design to backend functionality. I love creating modern, responsive, and user-friendly digital experiences that are both visually appealing and technically strong.

On the frontend, I work with technologies like React, JavaScript, HTML, CSS, and modern UI design concepts to build smooth and interactive interfaces. On the backend, I enjoy handling server-side logic, APIs, databases, and application functionality to create fully working systems.

I’m always exploring new technologies, improving my coding skills, and challenging myself with real-world projects. Whether it’s designing a clean dashboard, developing a responsive website, or building a complete full stack application, I enjoy every part of the development process.

My goal is to continuously grow as a developer, create impactful projects, and build digital experiences that people genuinely enjoy using.
</p>
                    </div>
                    <div className="info">
                        <div className="card">
                            <h3>20<span>+</span></h3>
                            <p>Projects Completed</p>
                            <p>Working with modern frameworks and tools</p>
                        </div>
                        <div className="card">
                            <h3>2<span>+</span></h3>
                            <p>Years of Experience</p>
                        </div>
                    </div>
                </div>
                <div className="img">
                    <img src={Me2} alt="Amine Hamzaoui" />
                </div>
            </div>
            <Skills/>
        </div>
    )
}
export default About;