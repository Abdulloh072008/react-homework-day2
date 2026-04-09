import React from 'react'
import logo from "./assets/logo (28).png"
import menu from "./assets/menu (2).png"
import calendar from "./assets/calendar 1 (1).png"
import person from "./assets/person 1 (1).png"
import pin from "./assets/pin 1 (1).png"
import Image from "./assets/Image - 2026-04-08T184251.338.png"
import Image1 from "./assets/Image.png"
import Image2 from "./assets/Image2.png"
import Image3 from "./assets/Image3.png"
import group78 from "./assets/Group 78 (1).png"
import group79 from "./assets/Group 79 (1).png"
import group80 from "./assets/Group 80.png"
import group81 from "./assets/Group 81.png"
import Rectangle from "./assets/Rectangle 847.png"
import Hotels from "./assets/Hotels.com-Logo.wine 1.png"
import Hyatt from "./assets/Hyatt-Logo.wine 1.png"
import park from "./assets/Park_Hotels_&_Resorts-Logo.wine 1.png"
import Cushman from "./assets/Cushman_&_Wakefield-Logo.wine 1.png"
import Hilton from "./assets/Hilton_Portland_Hotel-Logo.wine 1.png"
import Rectangle1 from "./assets/Rectangle1.png"
import image4 from "./assets/Image4.png"
import image5 from "./assets/Image5.png"
import image6 from "./assets/Image6.png"


const App = () => {
  return (
    <>
      <nav className='navbar'>
        <div>
          <img src={logo} alt="" />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "50px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "30px" }}>
            <p>Booking</p>
            <p>Facilities</p>
            <p>About Us</p>
            <p>Location</p>
            <p>Contact</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <img src={menu} alt="" />
            <button className='btn'>Sign In</button>
          </div>
        </div>
      </nav>

      <main>
        <section style={{ maxWidth: "1400px", margin: "auto", padding: "50px 0px" }}>
          <div className='contaner'>
            <div>
              <h1 style={{ fontSize: "60px", width: "645px" }}>Find Your Best Hotel for Deals</h1>
              <p style={{ fontSize: "20px", width: "475px", marginTop: "20px" }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
            </div>
            <div className='div1'>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div className='div2'>
                  <img src={calendar} alt="" />
                  <p style={{ fontSize: "24px" }}>Jun 10 - 14</p>
                </div>
                <div className='div2'>
                  <img src={person} alt="" />
                  <p style={{ fontSize: "24px" }}>2 Guests</p>
                </div>
              </div>

              <div>
                <div className='div3' style={{ width: "95%", display: "flex", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                    <img src={pin} alt="" />
                    <p style={{ fontSize: "24px" }}>United States</p>
                  </div>
                  <div className='divsearch'>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="icon">
                      <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className='div4'>
            <div>
              <img style={{ marginTop: "30px" }} src={Image} alt="" />
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: 'start', gap: '20px' }}>
              <img src={Image1} alt="" />
              <img src={Image2} alt="" />
            </div>
          </div>
        </section>

        <section className='section2'>
          <div className='conatner2'>
            <div style={{ width: "605px" }}>
              <h1 style={{ fontSize: "40px" }}>Facilities & Service</h1>
              <p style={{ marginTop: "20px" }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy </p>
            </div>
            <div style={{ width: "109px" }}>
              <p style={{ color: "blue", textAlign: "center" }}>View All</p>
              <hr style={{ width: "109px", height: "6px", borderRadius: "10px", border: '1px solid orange' }} />
            </div>
          </div>

          <div className='divgrid'>
            <div className='divbox'>
              <img style={{ marginBottom: "40px" }} src={group78} alt="" />
              <p style={{ fontSize: "20px" }}>Private Workspace</p>
              <p style={{ fontSize: "16px", textAlign: "center", marginTop: "10px", width: "260px" }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has</p>
            </div>
            <div className='divbox'>
              <img style={{ marginBottom: "40px" }} src={group79} alt="" />
              <p style={{ fontSize: "20px" }}>Parking Area</p>
              <p style={{ fontSize: "16px", textAlign: "center", marginTop: "10px", width: "260px" }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has</p>
            </div>
            <div className='divbox'>
              <img style={{ marginBottom: "40px" }} src={group80} alt="" />
              <p style={{ fontSize: "20px" }}>Free Wifi</p>
              <p style={{ fontSize: "16px", textAlign: "center", marginTop: "10px", width: "260px" }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has</p>
            </div>
            <div className='divbox'>
              <img style={{ marginBottom: "40px" }} src={group81} alt="" />
              <p style={{ fontSize: "20px" }}>Breakfast</p>
              <p style={{ fontSize: "16px", textAlign: "center", marginTop: "10px", width: "260px" }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has</p>
            </div>
          </div>
        </section>

        <section className='section3'>
          <div>
            <img src={Rectangle} alt="" />
          </div>
          <div className='div5' style={{ width: "586px" }}>
            <h1 style={{ fontSize: "40px" }}>Finest Luxury Hotels <br /> & Resort</h1>
            <p style={{ fontSize: "16px" }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "20px" }}>
              <div style={{ width: "110px" }}>
                <h1 style={{ textAlign: "center" }}>120K+</h1>
                <p style={{ fontSize: "16px", marginTop: "20px" }}>Website User</p>
              </div>
              <div style={{ width: "110px" }}>
                <h1 style={{ textAlign: "center" }}>110K+</h1>
                <p style={{ fontSize: "16px", marginTop: "20px" }}>Happy Clients</p>
              </div>
              <div style={{ width: "110px" }}>
                <h1 style={{ textAlign: "center" }}>20K+</h1>
                <p style={{ fontSize: "16px", marginTop: "20px" }}>Active Hotels</p>
              </div>
              <div style={{ width: "110px" }}>
                <h1 style={{ textAlign: "center" }}>8Y+</h1>
                <p style={{ fontSize: "16px", marginTop: "20px" }}>company Year</p>
              </div>
            </div>
            <div>
              <button className='btn2'>Explore More</button>
            </div>
          </div>
        </section>

        <section className='section4'>
          <img src={Hotels} alt="" />
          <img src={Hyatt} alt="" />
          <img src={park} alt="" />
          <img src={Cushman} alt="" />
          <img src={Hilton} alt="" />
        </section>

        <section className='section5'>
          <div className='div6'>
            <div>
              <img src={Image3} alt="" />
            </div>
            <div className='div7'>
              <div className='div7'>
                <img src={Rectangle1} alt="" />
                <p>Nazmul Nabeel</p>
                <p style={{ width: "498px", fontSize: "29px" }}>“Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the ”</p>
              </div>
            </div>
          </div>
        </section>

        <section className='section6'>
          <h1 style={{ fontSize: "40px" }}>Best Quality Hotels</h1>
          <p style={{ width: "409px",marginTop:"30px" }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
          <div className='contaner3'>
            <div style={{ display: "flex", gap: "25px" }}>
              <button className='btn3'>1 Star</button>
              <button className='btn3'>2 Star</button>
              <button className='btn3'>3 Star</button>
              <button className='btn3'>4 Star</button>
              <button className='btn3'>5 Star</button>
            </div>
            <div>
              <div style={{ width: "109px" }}>
                <p style={{ color: "blue", textAlign: "center" }}>View All</p>
                <hr style={{ width: "109px", height: "6px", borderRadius: "10px", border: '1px solid orange' }} />
              </div>
            </div>
          </div>

          <div className='divgrid1'>
            <div className='div8'>
              <div>
                <img src={image4} alt="" />
              </div>
              <div className='divcard'>
                <p style={{fontSize:"20px"}}>Swimming pool and beach of luxury...</p>
                <p style={{color:"gray"}}>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                <div className='contaner4'>
                  <p> <span style={{fontSize:"24px",color:"#3771C8"}}>$250</span> /NIGHT</p>
                  <div>
                    <button className='btn4'>Details</button>
                  </div>
                </div>
              </div>
            </div>
            <div className='div8'>
              <div>
                <img src={image5} alt="" />
              </div>
              <div className='divcard'>
                <p style={{fontSize:"20px"}}>InterContinental Fujairah Resort Clu...</p>
                <p style={{color:"gray"}}>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                <div className='contaner4'>
                  <p> <span style={{fontSize:"24px",color:"#3771C8"}}>$250</span> /NIGHT</p>
                  <div>
                    <button className='btn4'>Details</button>
                  </div>
                </div>
              </div>
            </div>
            <div className='div8'>
              <div>
                <img src={image6} alt="" />
              </div>
              <div className='divcard'>
                <p style={{fontSize:"20px"}}>Burj Al Arab - Jumeirah Street - Dub...</p>
                <p style={{color:"gray"}}>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                <div className='contaner4'>
                  <p> <span style={{fontSize:"24px",color:"#3771C8"}}>$250</span> /NIGHT</p>
                  <div>
                    <button className='btn4'>Details</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

export default App

//imperative
//declerative 
