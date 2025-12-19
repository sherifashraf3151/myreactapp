import React from "react";

export default function Contact() {
  return <>
  <section className="d-flex justify-content-center align-items-center">
      <div className="container d-flex justify-content-center align-items-center">

        <div className="d-flex my-5 justify-content-center align-items-center flex-column">
          <h1 className="fw-bolder text-dark">ABOUT COMPONENT</h1>
          <div className="position-relative mb-2">
          <div className="lineone-contact"></div>
          <i className="fa-solid fa-star text-dark"></i>
          <div className="linetwo-contact"></div>
          </div>

        <form className="w-100 d-flex flex-column gap-5 my-5">
          <div className="mb-3">
            <input type="text" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="User Name"/>
          </div>

          <div className="mb-3">
            <input type="number" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="User Age"/>
          </div>

          <div className="mb-3">
            <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="User email"/>
          </div>

          <div className="mb-3">
            <input type="password" className="form-control" id="exampleInputPassword1" placeholder="User Password"/>
          </div>


          <button type="submit" className="btn w-50 btn-success"> Send Message</button>
        </form>

        
        </div>
      </div>
    </section>
  </>;
}
