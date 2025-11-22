//commonAPI is a generic helper function that handles all axios setup in one place:avoid repeating axios code everywhere and to centralize API handling
import axios from 'axios'
const commonAPI=async(url,httpMethod,rqBody)=>{
    const requestConfig={
        url,
        method:httpMethod,
        data:rqBody
    };
    return await axios(requestConfig).then(res=>res).catch(err=>err)

}
export default commonAPI