import React from "react";
import internalImage from "./images/react-logo.png";

function App() {
  console.log("React app started");

  const username = "Archana";

  const headingStyle = {
    color: "purple",
    fontweight: "bold",
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className= "card text-center shadow p-4" style= {{width: "28rem"}}>
        <div className= "card-body">
          <h2 style={headingStyle}>
            Welcome to React Learning, {username}
          </h2>

          {/*Internal Image*/}
          <img
            src={internalImage}
            alt="Internal"
            className= "img-fluid my-3"
            style={{ width: "200px" }}
          />

          {/*External Image */}
          <img
            src= "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBkOYzqZRvDewgi9zA4hU_Ye9Xb8Wf2kNUog&s"
            alt="External"
            className="img-fluid my-3"
          />

          <p className= "text-secondary">
            This is a card with images and styles!
          </p>  
        </div>
      </div>
    </div>
  );
}

export default App;