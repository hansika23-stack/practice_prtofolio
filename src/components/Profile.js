import React from "react";

const Profile = () => {
  return (
    <section className="education" id="profile">
      <h2 className="heading">My Profile</h2>
      <div className="education-row">
        <div className="education-column">
          <h3 className="title">Education</h3>
          <div className="education-box">
            <div className="education-content">
              <div className="content">
                <div className="year">
                  <i className="bx bxs-calendar"></i>2022 - 2026
                </div>
                <h3>UnderGraduation - Neil Gogte Institute of Technology</h3>
                <p>
                  Currently pursuing my BE degree in Computer Science and
                  Engineering specializing in Artificial Intelligence and
                  Machine Learning.
                </p>
              </div>
            </div>
            <div className="education-content">
              <div className="content">
                <div className="year">
                  <i className="bx bxs-calendar"></i>2020 - 2022
                </div>
                <h3>Intermediate - Narayana Junior College</h3>
                <p>
                  Completed the Intermediate Examination from Narayana Junior
                  College, Hyderabad, India in 2022.
                </p>
              </div>
            </div>
            <div className="education-content">
              <div className="content">
                <div className="year">
                  <i className="bx bxs-calendar"></i>2020
                </div>
                <h3>Secondary School - Sri Chaitanya Schools</h3>
                <p>
                  Completed the Secondary School Examination at Sri Chaitanya
                  Schools, Hyderabad, in 2020.
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* <div className="education-column">
          <h3 className="title">Skills</h3>
          <div className="education-box">
            <div className="education-content">
              <div className="content">
                <h4>Technical Skills:</h4>
                <div className="skills">
                  <h4>Programming Languages:</h4>
                  <span>Java, Python, HTML, CSS, JavaScript</span>
                  <h4>Data Handling:</h4>
                  <span>SQL, NoSQL (MongoDB)</span>
                  <h4>Web Technologies:</h4>
                  <span>
                    HTML5, CSS3, JavaScript, React, Node.js, Express.js, MongoDB
                  </span>
                  <h4>Machine Learning:</h4>
                  <span>
                    Supervised Learning, Unsupervised Learning, Natural Language
                    Processing, Deep Learning (ANN, CNN, RNN, LSTM)
                  </span>
                  <h4>Version Control:</h4>
                  <span>Git, GitHub</span>
                  <h4>Others:</h4>
                  <span>Trello, JIRA, Agile Methodologies</span>
                </div>
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default Profile;
