import commonAPI from "./commonAPI";
import ServerURL from './serverURL'
//add blog data
export const addBlogAPI=async(blogData)=>{
    return await commonAPI(`${ServerURL}/blogs`,"POST",blogData)
}
//get all bloggs
export const getAllBlogAPI=async()=>{
    return await commonAPI(`${ServerURL}/blogs`,"GET",{})

}
//get only one blog by id
export const getBlogAPI=async(id)=>{
    return await commonAPI(`${ServerURL}/blogs/${id}`,"GET",{})

}
export const updateBlogAPI=async(id,blogData)=>{
    return await commonAPI(`${ServerURL}/blogs/${id}`,"PUT",blogData)
}
//delete the blog 
export const deleteBlogAPI=async(id)=>{
    return await commonAPI(`${ServerURL}/blogs/${id}`,"DELETE",{})
}

