import axios from 'axios';

const ApiFormData=axios.create({
    baseURL:import.meta.env.VITE_API_BASE_URL,
    withCredentials:true,
    headers:{
        "Content-Type":"multipart/form-data",
    },
});

const Api = axios.create({
    baseURL:import.meta.env.VITE_API_BASE_URL,
    withCredentials:true,
    headers:{
        "Content-Type":"application/json",
    },
});


const configg = {
  headers: {
    'authorization': `Bearer ${localStorage.getItem("token")}`
  }
}


export const createUserApi = (data) => ApiFormData.post("/api/test/createuser",data) //{} halyo bhane vaue return garna parcha
export const LoginUserApi = (data) => Api.post("/api/test/loginuser", data)
export const timelineReconstructionApi = (data) => ApiFormData.post("/api/timeline", data, configg);



