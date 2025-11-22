import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { styled } from '@mui/material/styles';
import Button from '@mui/material/Button';
import react, { useEffect, useState } from 'react'
import { addBlogAPI, getBlogAPI, updateBlogAPI } from '../service/allAPI';
import { useNavigate } from 'react-router-dom';


function Bloginput({ blogid }) {
    const navigate = useNavigate()
    const today = new Date()
    const date = today.toLocaleDateString('en-CA')
    const [FormData, setFormData] = useState({
        title: '',
        subtitle: "",
        author: '',
        twitter: '',
        facebook: '',
        instagram: "",
        destination: '',
        country: '',
        blogDescription: '',
        date: date
    })

    // fetch existing blog
    useEffect(() => {
        if (blogid) {
            const fetchBlog = async () => {
                try {
                    const res = await getBlogAPI(blogid)
                    const data = res.data

                    setFormData({
                        title: data.title,
                        subtitle: data.subtitle,
                        author: data.author,
                        twitter: data.twitter,
                        facebook: data.facebook,
                        instagram: data.instagram,
                        destination: data.destination,
                        country: data.country,
                        blogDescription: data.blogDescription,
                        date: data.date
                    })

                    
                } catch (err) {
                    alert("Failed to load blog for editing")
                }
            }
            fetchBlog();
        }
    }, [blogid])

    const handlechange = (e) => {
        setFormData({ ...FormData, [e.target.name]: e.target.value })
    }

    const handleFinish = async () => {
        const blogData = { ...FormData} // include image URL as is

        try {
            if (blogid) {
                await updateBlogAPI(blogid, blogData)
                alert("updated successfully")
                navigate(`/userform/${blogid}/view`)
            } else {
                const response = await addBlogAPI(blogData)
                alert("blog uploaded successfully")
                const savedblog = response.data
                navigate(`/userform/${savedblog.id}/view`)
            }
        } catch (error) {
            alert("upload failed")
        }
    }

    return (
        <div className='container text-center my-5 border shadow'>
            <div className="container py-5 mx-5 d-flex flex-column justify-content-center align-items-center">
                <h3 className='my-3'>{blogid ? "Edit the Blog" : "Enter the Blog Details"}</h3>

                <Box sx={{ width: 700, maxWidth: '100%', marginBottom: '1rem' }}>
                    <TextField value={FormData.title} name="title" onChange={handlechange} label="Blog Title" variant="standard" fullWidth />
                    <TextField value={FormData.subtitle} name="subtitle" onChange={handlechange} label="Blog SubTitle" variant="standard" fullWidth />
                    <TextField value={FormData.author} name="author" onChange={handlechange} label="Author Name" variant="standard" fullWidth />
                    <TextField value={FormData.twitter} name="twitter" onChange={handlechange} label="twitter Link" variant="standard" fullWidth />
                    <TextField value={FormData.facebook} name="facebook" onChange={handlechange} label="facebook Link" variant="standard" fullWidth />
                    <TextField value={FormData.instagram} name="instagram" onChange={handlechange} label="instagram Link" variant="standard" fullWidth />

                    <Box sx={{ width: 700, maxWidth: '100%', display: "flex", gap: 8, marginBottom: '2.5rem' }}>
                        <TextField value={FormData.destination} name="destination" onChange={handlechange} label="Destination" variant="standard" />
                        <TextField value={FormData.country} name="country" onChange={handlechange} label="Country" variant="standard" />
                    </Box>

                    <TextField
                        value={FormData.blogDescription}
                        name="blogDescription"
                        onChange={handlechange}
                        label="Blog Description"
                        multiline
                        rows={4}
                        fullWidth
                    />

                    
                </Box>

                <Button variant="contained" color="primary" size="large" sx={{ marginTop: 3 }} onClick={handleFinish}>
                    {blogid ? "Update" : "Upload"}
                </Button>
            </div>
        </div>
    )
}

export default Bloginput;
