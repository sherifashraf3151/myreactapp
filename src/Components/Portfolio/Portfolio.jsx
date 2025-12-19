import React, { useState } from 'react'
import poert1 from "../../assets/poert1.png";
import port2 from "../../assets/port2.png";
import port3 from "../../assets/port3.png";

export default function Portfolio() {


  const [selectedImage, setSelectedImage] = useState(null);





  return (
    <>
    <section className="d-flex justify-content-center align-items-center">
      <div className="container d-flex justify-content-center align-items-center">
        <div className="d-flex my-5  justify-content-center align-items-center flex-column">
          <h1 className="fw-bolder text-dark">ABOUT COMPONENT</h1>
          <div className="position-relative mb-2">
          <div className="lineone-contact"></div>
          <i className="fa-solid fa-star text-dark"></i>
          <div className="linetwo-contact"></div>
          </div>

          <div className="row">

            <div className="col-12 col-md-6 col-lg-4 p-3">
              <div className="item position-relative d-flex justify-content-center align-items-center">
                <img src={poert1} alt="" className='rounded-3 d-block w-100' />
                <div onClick={() => setSelectedImage(poert1)} className="layer position-absolute top-0 end-0 bottom-0 start-0 rounded-3 d-flex justify-content-center align-items-center">
                <i class="fa-solid fa-plus"></i>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 col-lg-4 p-3">
              <div className="item position-relative d-flex justify-content-center align-items-center">
                <img src={port2} alt="" className='rounded-3 d-block w-100' />
                <div  onClick={() => setSelectedImage(port2)} className="layer position-absolute top-0 end-0 bottom-0 start-0 rounded-3 d-flex justify-content-center align-items-center">
                <i class="fa-solid fa-plus"></i>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 col-lg-4 p-3">
              <div className="item position-relative d-flex justify-content-center align-items-center">
                <img src={port3} alt="" className='rounded-3 d-block w-100' />
                <div onClick={() => setSelectedImage(port3)} className="layer position-absolute top-0 end-0 bottom-0 start-0 rounded-3 d-flex justify-content-center align-items-center">
                <i class="fa-solid fa-plus"></i>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 col-lg-4 p-3">
              <div className="item position-relative d-flex justify-content-center align-items-center">
                <img src={poert1} alt="" className='rounded-3 d-block w-100' />
                <div onClick={() => setSelectedImage(poert1)} className="layer position-absolute top-0 end-0 bottom-0 start-0 rounded-3 d-flex justify-content-center align-items-center">
                <i class="fa-solid fa-plus"></i>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 col-lg-4 p-3">
              <div className="item position-relative d-flex justify-content-center align-items-center">
                <img src={port2} alt="" className='rounded-3 d-block w-100' />
                <div onClick={() => setSelectedImage(port2)} className="layer position-absolute top-0 end-0 bottom-0 start-0 rounded-3 d-flex justify-content-center align-items-center">
                <i class="fa-solid fa-plus"></i>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 col-lg-4 p-3">
              <div className="item position-relative d-flex justify-content-center align-items-center">
                <img  src={port3} alt="" className='rounded-3 d-block w-100' />
                <div onClick={() => setSelectedImage(port3)} className="layer position-absolute top-0 end-0 bottom-0 start-0 rounded-3 d-flex justify-content-center align-items-center">
                <i class="fa-solid fa-plus"></i>
                </div>
              </div>
            </div>
            
          </div>


        </div>


        {selectedImage && (
          <div className="popup d-flex justify-content-center align-items-center">
          <span onClick={() => setSelectedImage(null)}>&times;</span>
          <img src={selectedImage} alt="popup" className="w-50 rounded-3" />
          </div>
        )}

      </div>
    </section>
    </>
  )
}
