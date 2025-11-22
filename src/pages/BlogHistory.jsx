import React, { useEffect, useState } from 'react'
import BlogCard from '../components/BlogCard'
import { getAllBlogAPI } from '../service/allAPI'


function BlogHistory() {
    const [BlogHistory, setBlogHistory] = useState([]);

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const res = await getAllBlogAPI();
                setBlogHistory(res.data);
            } catch (error) {
                console.error("Failed to fetch blogs:", error);
            }
        };
        fetchBlogs();
    }, []);

    return (
        <div className="container "style={{marginTop:"10rem",color:'#4e3f29ff'}}>
            
            {BlogHistory.length === 0 ? (
                <p>No blogs available</p>
            ) : (
                <div className="row my-5">
                    {BlogHistory.map(blog => (
                        <div className="col-md-4 mb-4" key={blog.id}>
                            <BlogCard blog={blog} />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default BlogHistory;

