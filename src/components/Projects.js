import React from "react";

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <h2 className="heading">My Projects</h2>

      <div className="projects-container">
        <div className="projects-box">
          <i className="bx bx-code-alt"></i>
          <h3>Automated Student Counting In Classroom</h3>
          <p>
            The <strong>Automated Classroom Attendance Counting</strong> system
            is designed to accurately count students in classroom images,
            leveraging deep learning techniques. The project initially explored
            basic models like{" "}
            <span style={{ fontWeight: "bold", color: "rgb(255, 255, 255)" }}>
              CNN1
            </span>{" "}
            and{" "}
            <span style={{ fontWeight: "bold", color: "rgb(246, 246, 251)" }}>
              CNN2
            </span>{" "}
            before advancing to more sophisticated architectures such as{" "}
            <span style={{ fontWeight: "bold", color: "rgb(249, 249, 250)" }}>
              ResNet9
            </span>
            . To achieve higher accuracy and robustness, a customized{" "}
            <span style={{ fontWeight: "bold", color: "rgb(241, 241, 247)" }}>
              ResNet50
            </span>{" "}
            model was developed, featuring additional fully connected layers,
            dropout regularization, and a dual-branch design. This approach
            ensures precise attendance counting and scalability, making it
            suitable for real-time applications in educational and surveillance
            domains.
          </p>

          <div className="btn-box">
            <a
              href="https://github.com/Amith-Medisetty"
              className="bt"
            >
              ShowProject
            </a>
          </div>
        </div>

        <div className="projects-box">
          <i className="bx bx-code-alt"></i>
          <h3>Expense Tracker with Chatbot and Currency Conversion</h3>
          <p>
            The Expense Tracker with Chatbot and Currency Converter is a
            full-stack application designed to manage and analyze financial
            data efficiently. It integrates a chatbot using Gemini API to
            provide interactive assistance and personalized financial insights.
            Additionally, the system features real-time currency exchange rate
            updates and a currency converter using the Currency Converter API,
            enhancing usability for global users. Built with the MERN stack, it
            offers seamless data management, a user-friendly interface, and
            powerful tools for improved financial decision-making.
          </p>
          <div className="btn-box">
            <a
              href="https://github.com/Amith-Medisetty/Expense-Tracker"
              className="bt"
            >
              ShowProject
            </a>
          </div>
        </div>

        <div className="projects-box overflow">
          <i className="bx bx-code-alt"></i>
          <h3>Sentiment Analysis for Restaurant Reviews</h3>
          <p>
            The <strong>Sentiment Analysis for Restaurant Reviews</strong>{" "}
            system uses a trained NLP model to classify customer feedback as
            positive or negative. It leverages the{" "}
            <span style={{ fontWeight: "bold", color: "rgb(244, 249, 244)" }}>
              Bag of Words
            </span>{" "}
            model to represent textual data effectively and employs a{" "}
            <span style={{ fontWeight: "bold", color: "rgb(242, 244, 242)" }}>
              Linear Regression
            </span>{" "}
            model for classification. Designed for ease of use, the system
            allows restaurant owners to upload PDF reviews for analysis and
            generates a summary of sentiment percentages, enabling data-driven
            decisions to improve customer satisfaction.
          </p>
          <div className="btn-box">
            <a href="https://github.com/Amith-Medisetty" className="bt">
              ShowProject
            </a>
          </div>
        </div>

        <div className="projects-box overflow">
          <i className="bx bx-code-alt"></i>
          <h3>Fit Track</h3>
          <p>
            A full-stack application developed using the{" "}
            <strong>MERN Stack (MongoDB, Express.js, React.js, Node.js)</strong>{" "}
            to help users efficiently manage their workout data. The system
            enables seamless CRUD operations (Create, Read, Update, Delete) to
            track exercise details such as exercise name, load, and reps. It
            features a user-friendly interface for intuitive and efficient
            tracking of fitness progress and incorporates end-to-end
            authentication implemented using <strong>JWT</strong> for secure
            user login and data management.
          </p>

          <div className="btn-box">
            <a href="https://github.com/Amith-Medisetty/workouts" className="bt">
              ShowProject
            </a>
          </div>
        </div>

        <div className="projects-box">
          <i className="bx bx-code-alt"></i>
          <h3>Visit My Git Repo For more Info..!</h3>
          <p></p>
          <div className="btn-box">
            <a href="https://github.com/Amith-Medisetty" className="bt">
              Git-Hub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
