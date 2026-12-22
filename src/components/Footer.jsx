import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} Sanket Game.
        All Rights Reserved.
      </p>
      <p>Built with React.js</p>
    </footer>
  );
}

export default Footer;