import React from "react";
import Wrapper from "../sections/Wrapper";
import avatarImage from "../assets/pokeball-icon.png";
import { FaGithub } from "react-icons/fa";

function About() {
  return (
    <div className="profile">
      <img src={avatarImage} alt="Pokédex" className="profile-image" />
      <h1 className="profile-text">Thiago Wenceslau</h1>
      <h2 className="profile-text">Developer of this Pokédex</h2>
      <h4 className="profile-text">
        A complete Pokémon explorer built with React, TypeScript and Firebase
      </h4>
      <div className="profile-links">
        <a href="https://github.com/wenceslauthiagon">
          <FaGithub />
        </a>
      </div>
    </div>
  );
}

export default Wrapper(About);
