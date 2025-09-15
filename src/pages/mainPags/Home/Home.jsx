import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button';
import NoteModel from '../../../components/NoteModel';
import { getNoteApi } from '../../../apis/mainapi';
import Note from '../../../components/Note';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';


export default function Home() {
   const [show, setShow] = useState(false);
   const navigate = useNavigate();

   const handleShow = () => setShow(true);
   const [notes, setNotes] = useState(null);
   const [isupdateMode, setisupdateMode] = useState(false) //falg
   const [selectedNote, setselectedNote] = useState(null)
   const [isLoading, setIsLoading] = useState(true)
   const [error, setError] = useState(null)
   
   const handleClose = () => {setShow(false)
     setisupdateMode(false)
     setselectedNote(null)
   }

   
    function handleUpdate(note){
     setShow(true)
     setisupdateMode(true)
     setselectedNote(note)
     
     

   }
  
  function getAllNote(){
    setIsLoading(true)
    setError(null)
    
    getNoteApi().then((res)=>{
      console.log(res)
      setNotes(res.data.notes || [])
      setError(null)
    }).catch((err)=>{
      console.log(err)
      
      // Check if the error is due to authentication issues
      if (err.response?.status === 401 || err.response?.status === 403) {
        toast.error("Session expired. Please log in again.");
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        setError("Failed to load notes. Please try again.")
        toast.error("Failed to load notes. Please try again.");
      }
    }).finally(() => {
      setIsLoading(false)
    })

  }


  



  useEffect(function(){
    getAllNote()

  },[])



  return (
    <div className="responsive-container">
      {/* Header Section */}
      <div className="text-center responsive-padding">
        <h1 className="responsive-title mb-3">My Notes</h1>
        <p className="responsive-text text-muted mb-4">
          Organize your thoughts and ideas
        </p>
        <Button 
          variant="primary" 
          onClick={handleShow}
          className="btn-responsive"
          size="lg"
        >
          Add New Note
        </Button>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="loading-state-container">
          <div className="loading-state">
            <div className="loader mx-auto mb-3"></div>
            <p className="loading-text">Loading your notes...</p>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && !isLoading && (
        <div className="empty-state-container">
          <div className="empty-state error-state">
            <div className="empty-state-icon">
              ⚠️
            </div>
            <h3 className="empty-state-title">OPPS... Not Found Note </h3>
            <p className="empty-state-description">
              {error}
            </p>
            <Button 
              variant="primary" 
              onClick={getAllNote}
              className="empty-state-button"
              size="lg"
            >
              Try Again
            </Button>
          </div>
        </div>
      )}

      {/* Notes Grid */}
      {!isLoading && !error && notes && notes.length > 0 && (
        <div className="responsive-grid">
          {notes.map((note) => (
            <Note 
              note={note} 
              handleUpdate={() => handleUpdate(note)} 
              getAllNote={getAllNote}
              key={note._id}
            />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !error && notes && notes.length === 0 && (
        <div className="empty-state-container">
          <div className="empty-state">
            <div className="empty-state-icon">
              📝
            </div>
            <h3 className="empty-state-title">No Notes Yet</h3>
            <p className="empty-state-description">
              You haven't created any notes yet. Start organizing your thoughts and ideas by creating your first note!
            </p>
            <Button 
              variant="primary" 
              onClick={handleShow}
              className="empty-state-button"
              size="lg"
            >
              Create Your First Note
            </Button>
          </div>
        </div>
      )}

      {/* Note Modal */}
      <NoteModel  
        selectedNote={selectedNote}  
        isupdateMode={isupdateMode}  
        getAllNote={getAllNote} 
        show={show} 
        handleClose={handleClose}  
      />
    </div>
  )
}