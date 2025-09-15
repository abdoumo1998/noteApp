import axios from "axios";

export function AddNoteApi(title , content){
     return axios.post("https://note-sigma-black.vercel.app/api/v1/notes",
        {
            title:title,
            content:content
        },
        {headers:{token:`3b8ny__${localStorage.getItem("token")}`}
    }
    )
    .then((res)=>{ return res
    })
    .catch((err)=>{throw err
    })


}

export function getNoteApi(){
     return axios.get("https://note-sigma-black.vercel.app/api/v1/notes",
        {headers:{token:`3b8ny__${localStorage.getItem("token")}`}
    }
    )
    .then((res)=>{ return res
    })
    .catch((err)=>{throw err
    })


}

export function DelteNote(id){
     return axios.delete(`https://note-sigma-black.vercel.app/api/v1/notes/${id}`,
        {headers:{token:`3b8ny__${localStorage.getItem("token")}`}
    }
    )
    .then((res)=>{ return res
    })
    .catch((err)=>{throw err
    })


}








export function updateNote(id , title , content){
     return axios.put(`https://note-sigma-black.vercel.app/api/v1/notes/${id}`,{
        title:title,
        content:content
     }
        ,{headers:{token:`3b8ny__${localStorage.getItem("token")}`}
    }
    )
    .then((res)=>{ return res
    })
    .catch((err)=>{throw err
    })


}