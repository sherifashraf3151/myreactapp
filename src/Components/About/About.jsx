import React from "react";

export default function About() {
  return (
    <section className="about d-flex justify-content-center align-items-center">
      <div className="container d-flex justify-content-center align-items-center">
        <div className="d-flex justify-content-center align-items-center flex-column book">
          <h1 className="fw-bolder text-light">ABOUT COMPONENT</h1>
          <div className="position-relative mb-2">
          <div className="lineone"></div>
          <i class="fa-solid fa-star"></i>
          <div className="linetwo"></div>
          </div>
        <div className="d-flex gap-4 about_p">
          <p className="w-50">Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
          <p className="w-50">Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
        </div>
        </div>
      </div>
    </section>
  );
}
