import React, { useEffect, useState } from 'react'
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { AddNoteApi, updateNote } from './../apis/mainapi';
import { Bounce, toast } from 'react-toastify';

export default function NoteModel({handleClose , show ,getAllNote , isupdateMode , selectedNote }) {

    // Get the data from input
    const [titlenote, setTittlenote] = useState("")
    const [contnote, setcontnote] = useState("")
    const [isloading, setisloading] = useState(false)

    // console.log(tittlenote , contnote);

    useEffect(function(){
      if(selectedNote!= null){
        setTittlenote(selectedNote.title)
        setcontnote(selectedNote.content)

      }else{
        setTittlenote("")
        setcontnote("")

      }
      
    }, [show])
    



    function addNote(){
      setisloading(true)
      AddNoteApi(titlenote,contnote)
      .then((res)=>{ 
        console.log(res);
        
        toast('Death note is Added', {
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

      })
      .catch((err)=>{ toast.error(err?.response?.data?.msg , {
position: "top-right",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",
transition: Bounce,
})})
      .finally(()=>{setisloading(false)
        handleClose()
      })


    }



    function UpdateNotes(){
      setisloading(true)

      updateNote(selectedNote._id,titlenote,contnote).then((res)=>{console.log(res)
         toast('Death note is Added', {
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
      }).finally(()=>{setisloading(false)
        handleClose()
      })
    }



    function handleSubmit(e){
        e.preventDefault()
        if(isupdateMode){
          UpdateNotes()
        }else{

          addNote()
        }

    }
    



  return (
    <>
    
       <Modal show={show} onHide={handleClose} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title className="responsive-title">
            {isupdateMode ? "Update Note" : "Add Note"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="responsive-padding">
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label className="responsive-text">
                <strong>Title</strong>
              </Form.Label>
              <Form.Control
                onChange={(e)=>setTittlenote(e.target.value)}
                value={titlenote}
                type="text"
                placeholder="Enter note title..."
                autoFocus
                className="form-control"
                required
              />
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              <Form.Label className="responsive-text">
                <strong>Content</strong>
              </Form.Label>
              <Form.Control 
                onChange={(e)=>setcontnote(e.target.value)}
                value={contnote}
                placeholder="Enter note content..." 
                as="textarea" 
                rows={4}
                className="form-control"
                required
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer className="flex-responsive">
          <Button 
            variant="secondary" 
            onClick={handleClose}
            className="btn-responsive"
            disabled={isloading}
          >
            Cancel
          </Button>
          {isupdateMode ? (
            <Button 
              variant="primary" 
              type='submit'
              onClick={handleSubmit}
              className="btn-responsive"
              disabled={isloading || !titlenote.trim() || !contnote.trim()}
            >
              {isloading ? (
                <>
                  <span className="loader me-2"></span>
                  Updating...
                </>
              ) : (
                "Update Note"
              )}
            </Button>
          ) : (
            <Button 
              variant="primary" 
              type='submit'
              onClick={handleSubmit}
              className="btn-responsive"
              disabled={isloading || !titlenote.trim() || !contnote.trim()}
            >
              {isloading ? (
                <>
                  <span className="loader me-2"></span>
                  Creating...
                </>
              ) : (
                "Add Note"
              )}
            </Button>
          )}
        </Modal.Footer>
      </Modal>
    </>
  )
}
