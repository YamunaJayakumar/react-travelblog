import React from 'react'

function Footer() {
  return (
    <div className=' w-100 p-5 d-flex justify-content-center align-items-center' style={{ height: '70',backgroundColor:'#b49a74ff' }}>
      <div className="container "style={{paddingTop:"7rem"}}>
        <div className="row gap-3">
          <div className="col-md-3 " style={{marginLeft:'-6rem'}}>
            <h6 style={{ fontSize: '10rem', fontWeight: '12', fontFamily: 'system-ui' }} className='text-black text-left' >.BLOG</h6>
          </div>
          <div className="col-md-1"></div>
          <div className="col-md-2 text-light d-flex flex-column justify-content-center align-items-start" style={{color:'#3e301cff'}}>
            <h4  className="text-black ">Quick Links</h4>

            <a href="" className="text-decoration-none "style={{color:'#070707ff'}}>Home</a>
            <a href="" className="text-decoration-none "style={{color:'#101010ff'}}>Destinations</a>
            <a href="" className="text-decoration-none " style={{color:'#070707ff'}}>Travel Guides</a>
            <a href="" className="text-decoration-none "style={{color:'#030303ff'}}>Photo Stories</a>
            <a href="" className="text-decoration-none "style={{color:'#050505ff'}}>About</a>
            <a href=" " className="text-decoration-none "style={{color:'#0a0a0aff'}}>Contact</a>
          </div>
           <div className="col-md-2 text-light d-flex flex-column justify-content-center align-items-start">
            <h4  className="text-black">Popular Destinations</h4>

            <a href="" className="text-decoration-none "style={{color:'#060606ff'}}>Bali, Indonesia</a>
            <a href="" className="text-decoration-none "style={{color:'#080808ff'}}>Paris, France</a>
            <a href="" className="text-decoration-none "style={{color:'#121111ff'}}>Kerala, India</a>
            <a href="" className="text-decoration-none "style={{color:'#10100fff'}}>Tokyo, Japan</a>
            <a href="" className="text-decoration-none "style={{color:'#111111ff'}}>New York, USA</a>
            
          </div>
           <div className="col-md-2 text-light d-flex flex-column justify-content-center align-items-start">
            <h4  className="text-black">Travel Resources</h4>

            <a href="" className="text-decoration-none text-black">Budget Travel Tips</a>
            <a href="" className="text-decoration-none text-black">Solo Travel</a>
            <a href="" className="text-decoration-none text-black">Food & Culture</a>
            <a href="" className="text-decoration-none text-black">Backpacking Guides</a>
            <a href="" className="text-decoration-none text-black">Visa & Safety Information</a>
            
          </div>
           <div className="col-md-2 text-light d-flex flex-column justify-content-center align-items-start">
            <h4 className="text-black">Follow Us</h4>

            <a href="" className="text-decoration-none text-black">Instagram</a>
            <a href="" className="text-decoration-none text-black">YouTube</a>
            <a href="" className="text-decoration-none text-black">Pinterest</a>
            <a href="" className="text-decoration-none text-black">Facebook</a>
            <a href="" className="text-decoration-none text-black">Twitter</a>
            
          </div>
        </div>
        <div className="row text-black text-center mt-5">
          <p>&copy; 2025 WanderSphere. All Rights Reserved.
Crafted with passion for travelers worldwide.</p>
        </div>
        <div className="d-flex  gap-4 justify-content-start align-items-center mt-5" style={{marginLeft:'-6rem'}}>
          <a href="" className="text-decoration-none text-black ">Privacy Policy</a>
<a href="" className="text-decoration-none text-black">Terms & Conditions</a>
<a href="" className="text-decoration-none text-black">Cookie Policy</a>
<a href="" className="text-decoration-none text-black">Affiliate Disclosure</a>
        </div>
      </div>

    </div>
  )
}

export default Footer