import React from "react";
import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import Profile from "./components/Profile";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import Skills from "./components/Skills";

const App = () => {
  return (
    <div>
      <Header />
      <Home />
      <About />
      <Skills/>
      <Profile />
      <Projects />
      <Footer />
    </div>
  );
};

export default App;
