import React from "react";
import avataaars from "../../assets/avataaars.svg";
export default function Home() {
  return (
    <section className="home d-flex justify-content-center align-items-center">
      <div className="container d-flex justify-content-center align-items-center flex-column">
        <img src={avataaars} alt="" className="mb-5"/>
        <h1 className="fw-bolder text-light">START FRAMEWORK</h1>
        <div className="position-relative mb-2 book">
          <div className="lineone"></div>
          <i class="fa-solid fa-star"></i>
          <div className="linetwo"></div>
        </div>
        <p>Graphic Artist - Web Designer - Illustrator</p>
      </div>
    </section>
  );
}
