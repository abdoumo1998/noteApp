 import { useState } from 'react'
import { Button, Card } from 'react-bootstrap'
import { DelteNote } from '../apis/mainapi'
import { Bounce, toast } from 'react-toastify'

// ui cart

export default function Note({note ,getAllNote, handleUpdate}) {
    const [isloading, setisloading] = useState(false)



    function deleteNote(){
        setisloading(true)
        DelteNote(note._id).then((res)=>{
          console.log(res)
             toast.success('the Note is Deleted', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
               closeOnClick: false,
               pauseOnHover: true,
              draggable: true,
              progress: undefined,
              theme: "light",
          transition: Bounce,
                  });
                  getAllNote()
          
          
        }).catch((err)=>{console.log(err);
        }).finally(()=>setisloading(false))

    }
    
  return (
    <div className="card-responsive">
      <Card className="h-100">
        <Card.Body className="d-flex flex-column">
          <Card.Title className="responsive-title mb-3">{note.title}</Card.Title>
          <Card.Text className="responsive-text flex-grow-1 mb-3">
            {note.content}
          </Card.Text>
          
          <div className="flex-responsive mt-auto">
            <Button 
              variant="outline-primary" 
              onClick={handleUpdate}
              className="btn-responsive flex-fill"
              size="sm"
            >
              Update
            </Button>
            <Button 
              variant="outline-danger"
              className="btn-responsive flex-fill"
              size="sm"
              onClick={deleteNote}
            >
              {isloading?<><span className='loader'></span></>:"Delete"}
              
            </Button>
          </div>
        </Card.Body>
      </Card>
    </div>
  )
}
