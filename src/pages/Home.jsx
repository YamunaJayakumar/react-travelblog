import React from 'react'
import { Link } from 'react-router-dom'

function Home() {

  return (
    <div >
      <div style={{ paddingTop: '5rem' }}>
        <div className="d-flex mx-4 my-3 ">
          <div style={{ display: 'flex ', gap: '11px' }}>
            <img style={{ width: "200px", height: '150px', objectFit: 'cover', borderRadius: '8px' }} src="https://images.squarespace-cdn.com/content/v1/5a3bb03b4c326d76de73ddaa/1614244654288-BB0ZBFMJOIRZY6MDI3RC/The+Common+Wanderer-0144+2.jpg?format=500w" alt="" />
            <img style={{ width: "200px", height: '150px', objectFit: 'cover', borderRadius: '8px' }} src="https://i.pinimg.com/1200x/b5/39/dc/b539dc7ca8c25ea88f668bd479a26349.jpg" alt="" />
            <img style={{ width: "200px", height: '150px', objectFit: 'cover', borderRadius: '8px' }} src="https://i.pinimg.com/736x/e8/16/d7/e816d7e9ea4185c54ed32cd486b847d8.jpg" alt="" />
            <img style={{ width: "200px", height: '150px', objectFit: 'cover', borderRadius: '8px' }} src="https://i.pinimg.com/1200x/ac/63/87/ac63872e3643c04b4cfddbcf87772872.jpg" alt="" />
            <img style={{ width: "200px", height: '150px', objectFit: 'cover', borderRadius: '8px' }} src="https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFsaXxlbnwwfHwwfHx8MA%3D%3D" alt="" />
            <img style={{ width: "200px", height: '150px', objectFit: 'cover', borderRadius: '8px' }} src="https://plus.unsplash.com/premium_photo-1666254759561-8c21a4094ac5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHN3aXR6ZXJsYW5kfGVufDB8fDB8fHww" alt="" />
            <img style={{ width: "200px", height: '150px', objectFit: 'cover', borderRadius: '8px' }} src="https://i.pinimg.com/1200x/b4/c2/f8/b4c2f859e61841b0ef552a9a9c1c8325.jpg" alt="" />
          </div>

        </div>

        <div className=' d-flex justify-content-center aligh-items-center mx-4 my-5'>
          <div style={{ height: "150vh", backgroundSize: 'cover', backgroundAttachment: 'fixed', width: "100%", backgroundImage: 'url("https://images.squarespace-cdn.com/content/v1/5a3bb03b4c326d76de73ddaa/ebe8dbb1-2e17-4aab-a254-e00618db2f7e/The_Common_Wanderer_-1006+%283%29.jpg?format=2500w")' }} className="rounded d-flex justify-content-center aligh-items-center ">
            <div style={{ height: "90vh" }} className="d-flex flex-column justify-content-center aligh-items-center">
              <h1 className="text-center text-white mt-5 mx-5"  style={{ fontSize: '80px' }}>Discover hidden gems, popular destinations, and unforgettable experiences.</h1>
              <div className=' d-flex justify-content-center aligh-items-center gap-4  mx-5'>
                <Link to={'/userform'} className="btn  shadow text-light text-center my-5" style={{backgroundColor:'#b49a74ff',padding: '1rem 1.5rem', fontSize: '16px'}}>Create New Blog</Link>
                <Link to={'/history'} className="btn  shadow text-light text-center my-5" style={{backgroundColor:'#b49a74ff',padding: '1rem 1.5rem', fontSize: '16px'}}>Blogs</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Story Section */}
      <section className="mx-4 " style={{ margin:' 15rem 0',
  color: '#503c21ff'}}>
        <div className="row m-5">
          <div className="col-md-5">
            <h2 className="text-start">
              Helping You Discover the Intersection of Travel and Culture in
              Destinations Worldwide.
            </h2>

            <p className="text-start mt-5 lh-base">
              Dear Fellow Wanderer,
              <br />
              <br />
              Welcome to Backpack Diaries. I’m thrilled you’ve stumbled upon
              this little corner of the world where stories are written one step
              at a time...
              <br />
              <br />
              With a backpack and a curious heart,
              <br />—The Traveler
            </p>
          </div>

          <div className="col-md-1"></div>

          <div className="col-md-5 d-flex justify-content-center">
            <img
              className="w-100"
              src="https://images.squarespace-cdn.com/content/v1/5a3bb03b4c326d76de73ddaa/ebe8dbb1-2e17-4aab-a254-e00618db2f7e/The_Common_Wanderer_-1006+%283%29.jpg?format=2500w"
              alt=""
            />
          </div>
        </div>
      </section>

      {/* link */}

      <div className="row mx-4  "style={{margin:'  10rem 0 10rem 0',color:'#503c21ff'}}>
        <h1 className='text-center my-3'>The Latest Travel Guides, Stories, and Tips</h1>
        <p className='text-center  mb-5'>The most recent dispatches from a life spent on the road</p>
        <div
          className="col-md-3 border d-flex align-items-end border rounded"
          style={{
            backgroundImage: 'url("https://images.squarespace-cdn.com/content/v1/5a3bb03b4c326d76de73ddaa/1754377570264-LFZYWYUHWS2C8LHBO77I/The_Common_Wanderer_-2.jpg?format=500w")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            height: '20rem',
            padding: '1rem', // optional: adds some spacing from bottom
          }}
        >
          <h6 className="text-start text-white">Chasing Sunsets: A Weekend in Santorini</h6>
        </div>
        <div
          className="col-md-3 border d-flex align-items-end border rounded"
          style={{
            backgroundImage: 'url("https://images.squarespace-cdn.com/content/v1/5a3bb03b4c326d76de73ddaa/1659496832556-RWUQ1UFSHW7G2DYY62Y8/The_Common_Wanderer_-0432-3.jpg?format=500w")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            height: '20rem',
            padding: '1rem'
          }}
        >
          <h6 className="text-start text-white">Lost in the Streets of Marrakechi</h6>
        </div>
        <div
          className="col-md-3 border d-flex align-items-end border rounded"
          style={{
            backgroundImage: 'url("https://images.squarespace-cdn.com/content/v1/5a3bb03b4c326d76de73ddaa/1642522989206-S8ZLRXT1PN672JC7QWU5/The+Common+Wanderer-185-2.jpg?format=500w")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            height: '20rem',
            padding: '1rem', // optional: adds some spacing from bottom
          }}
        >
          <h6 className="text-start text-white">A Day in Tokyo: Neon Lights & Quiet Temples</h6>
        </div>
        <div
          className="col-md-3 border d-flex align-items-end border rounded"
          style={{
            backgroundImage: 'url("https://images.squarespace-cdn.com/content/v1/5a3bb03b4c326d76de73ddaa/1652066272801-H15KU8XUZS14E5IASHQ5/The+Common+Wanderer-673-3.jpg?format=500w")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            height: '20rem',
            padding: '1rem', // optional: adds some spacing from bottom
          }}
        >
          <h6 className="text-start text-white">Hiking the Hidden Trails of Patagonia</h6>
        </div>



      </div>
      <div className="p-5 d-flex flex-column  rounded justify-content-center aligh-items-center mx-5 "style={{margin:'  10rem 0 10rem 0',color:'#503c21ff'}}>
        <h1 className='text-center py-3'>Postcards from the road.</h1>
<div style={{margin:' 0 15rem 0 13rem'}}>
          <h6 className='text-center pb-3 px-5'>Join 200,000+ people and receive monthly travel stories, responsible travel tips and guides, and stunning photography to inspire your wanderlust. It's the best of travel, straight to your inbox</h6>
  
</div>        <div className="d-flex gap-3 justify-content-center aligh-items-center mx-auto w-100">

          <input type="text" placeholder="email" className='p-3 w-50 '  /> <button className="btn text-light px-3" style={{backgroundColor:'#ab9471ff'}}>subscribe</button>

        </div>

      </div>

      <div className=" my-5 d-flex justify-content-center align-items-center gap-3">
        <img style={{ width: '16rem' }} src="https://images.squarespace-cdn.com/content/v1/53172b1be4b0cc8a5401db4a/1739822453151-2HI16Y4ITLV7UGDXKISU/image-asset.jpeg?format=300w" alt="" />
        <img style={{ width: '16rem' }} src="https://images.squarespace-cdn.com/content/v1/53172b1be4b0cc8a5401db4a/1734716114909-Q125UCIXP6SIVWB9LUNK/image-asset.jpeg?format=300w" alt="" />
        <img style={{ width: '16rem' }} src="https://images.squarespace-cdn.com/content/v1/53172b1be4b0cc8a5401db4a/1733344458912-DPYWT264PESAYO0PMWQS/image-asset.jpeg?format=300w" alt="" />
        <img style={{ width: '16rem' }} src="https://images.squarespace-cdn.com/content/v1/53172b1be4b0cc8a5401db4a/1733262089419-X6FRG244HJB46LBVYG5Q/image-asset.jpeg?format=300w" alt="" />
        <img style={{ width: '16rem' }} src="https://images.squarespace-cdn.com/content/v1/53172b1be4b0cc8a5401db4a/1733184707936-1HBWF11ACDJHC7H4KIPD/image-asset.jpeg?format=300w" alt="" />

      </div>
    </div >
  )
}

export default Home