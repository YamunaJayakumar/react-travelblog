import React, { useEffect, useState } from 'react'
import { BsDot } from "react-icons/bs";
import { RiFacebookCircleFill } from "react-icons/ri";
import { FaInstagramSquare } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { useNavigate, useParams } from 'react-router-dom'
import { deleteBlogAPI, getBlogAPI, updateBlogAPI } from '../service/allAPI';
import { MdDelete } from "react-icons/md";
import { MdEdit } from "react-icons/md";
import { MdHistory } from "react-icons/md";
function BlogView() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [Blog, setBlog] = useState(null);

  useEffect(() => {
    const fetchBlog = async () => {
      const response = await getBlogAPI(id)
      console.log(response.data)
      setBlog(response.data)
    }
    fetchBlog()

  }, [id])
  console.log(Blog)

  //function for delete blog
  const handleDelete = async () => {
    
      await deleteBlogAPI(Blog.id);
      alert("Blog removed successfully");
      navigate('/');
    
  };
  if (!Blog) {
    return <p>Loading...</p>; // or a spinner
  }
  return (
    <div style={{marginTop:'8rem'}}>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', margin: '2rem 0', zIndex: 10 }}>
  <button className='btn   ' onClick={handleDelete} style={{ padding: '10px 14px', fontSize: '16px' }}><MdDelete style={{fontSize: '34px'}}/></button>
  <button className='btn  ' onClick={() => navigate(`/edit/${id}`)} style={{ padding: '0.5rem 1rem', fontSize: '16px' }}><MdEdit style={{fontSize: '34px'}}/> </button>
  <button className='btn ' onClick={() => navigate('/history')} style={{ padding: '0.5rem 1rem', fontSize: '16px' }}><MdHistory style={{fontSize: '34px'}}/></button>
</div>


      <div className="d-flex justify-content-center align-items-center" >
        <div className=" w-75 my-5 mx-5 px-5 py-5 border "style={{backgroundColor:'#f0e7dbff'}} >
          <div className="container" >
            <div className="row">
              <div className="d-flex justify-content-center align-items-center mt-2">
                <div className="d-flex justify-content-center align-items-center " >
                  <h6>{Blog.date}</h6><BsDot /><h6>{Blog.author
                  }</h6><BsDot /><h6>1 min read</h6>
                </div>
              </div>


              <div className="row">
                <h2 className="text-center my-2 ">{Blog.title} </h2>
                <h4 className="text-center my-1 ">{Blog.subtitle} </h4>
                <div className='d-flex justify-content-center align-items-center my-1'>
                  <h6 className="text-center mb-1">{Blog.destination}</h6> | <h6 className="text-center mb-1">{Blog.country}</h6>
                </div>

                <div className="row my-2 mx-auto d-flex justify-content-center align-items-center ">
                  <img style={{ width: '100%',height:'25rem' }} src='https://i.pinimg.com/736x/60/55/d9/6055d9538165b369bcf35481189c8dd1.jpg' alt="" />


                </div>
                <p className="text-justify my-3 mx-2" style={{ fontSize: '13px' }}>{Blog.blogDescription}</p>
              </div>
            </div>
            <div className="d-flex justify-content-center align-items-center border-top border-bottom  border-dark p-3 gap-3">
              <a href={Blog.facebook}style={{color:'#a18a69ff'}}><RiFacebookCircleFill className='fs-1' /></a>
              <a href={Blog.instagram}style={{color:'#a18a69ff'}}><FaInstagramSquare className='fs-1' /></a>
              <a href={Blog.twitter} style={{color:'#a18a69ff'}}><FaSquareXTwitter className='fs-1' /></a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BlogView