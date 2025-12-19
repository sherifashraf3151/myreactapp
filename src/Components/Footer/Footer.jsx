import React from 'react'

export default function Footer() {
  return (
    <>
    <footer className='py-0 d-flex flex-column'>
      <div className="container">

        <div>

          <div className='d-flex footer-main'>

            <div className='d-flex flex-column justify-content-center align-items-center'>
              <h3>LOCATION</h3>
              <p>2215 John Daniel Drive </p>
              <p>Clark, MO 65243</p>
            </div>

            <div className='d-flex flex-column justify-content-center align-items-center gap-2'>
              <h3>AROUND THE WEB</h3>
              <div className='d-flex justify-align-content-between align-items-center gap-4'>
                <div className='border rounded-circle icon-circle'><i className="fa-brands fa-facebook-f"></i></div>
                <div className='border rounded-circle icon-circle'><i className="fa-brands fa-twitter"></i></div>
                <div className='border rounded-circle icon-circle'><i className="fa-brands fa-linkedin-in"></i></div>
                <div className='border rounded-circle icon-circle'><i className="fa-solid fa-globe"></i></div>
              </div>
            </div>

            <div className='d-flex flex-column justify-content-center align-items-center'>
              <h3>ABOUT FREELANCER</h3>
              <p>Freelance is a free to use , licensed Bootstrap theme created by Route </p>
              <p></p>
            </div>

          </div>


        </div>


      </div>
        <div className='footer d-flex justify-content-center align-items-center p-3'>
          <p>Copyright © Your Website 2021</p>
        </div>
    </footer>
    </>
  )
}
