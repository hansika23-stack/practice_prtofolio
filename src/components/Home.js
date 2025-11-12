import React from "react";

const Home = () => {
  return (
    <section className="home" id="home">
      <div className="home-content">
        <h3>Hello, It's Me</h3>
        <h1>Amith Medisetty</h1>
        <h3>And I'm a <span>Full-Stack Developer</span></h3>
        <p>
                I am a passionate and dedicated 3rd-year Computer Science and Engineering (AIML) student pursuing my BE degree. I have a strong enthusiasm for technology and a relentless curiosity that drives me to explore the ever-evolving world of computer science and artificial intelligence. During my academic journey, I've gained a solid foundation in programming, algorithms, and software development, and I'm excited to apply this knowledge to real-world challenges. I thrive on problem-solving and love to create innovative solutions. My goal is to continue learning, growing, and contributing to the exciting field of computer science. Welcome to my portfolio, where you can explore my projects, experiences, and insights into my journey as a Computer Science student.</p>
        <div className="Professional-details">
          <div className="btn-box">
            <a href="https://www.linkedin.com/in/amith-medisetty-3479192b1" className="bt">Linked-In</a>
          </div>
          <div className="btn-box">
            <a href="Amith_resume.pdf" className="bt">Download CV</a>
          </div>
          <div className="btn-box">
            <a href="https://github.com/Amith-Medisetty" className="bt">Git-Hub</a>
          </div>
        </div>
      </div>
      {/* <div className="home-img">
        <img src="MyPic.jpg" alt="Amith Medisetty" width="300" height="800" />
      </div> */}
    </section>
  );
};

export default Home;
