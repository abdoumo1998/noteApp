import axios from "axios";


export function callRegApi(data){
    return   axios.post("https://note-sigma-black.vercel.app/api/v1/users/signUp",data)
    .then((res)=>{return res})
    .catch((err)=>{throw err})


}
export function calllogApi(data){
    return   axios.post("https://note-sigma-black.vercel.app/api/v1/users/signIn",data)
    .then((res)=>{return res})
    .catch((err)=>{throw err})


}

// Logout utility function
export function logoutUser() {
    // Clear token from localStorage
    localStorage.removeItem("token");
    
    // You can add additional cleanup here if needed
    // For example, clear other user-related data
    
    return Promise.resolve({ success: true });
}