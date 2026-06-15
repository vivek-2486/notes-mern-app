import React from 'react'
import Navbar from '../components/Navbar'
import NotesCard from '../components/NotesCard'
import { useState } from 'react'
import { useEffect } from 'react';
import axios from 'axios';
import { use } from 'react';


function Home() {

  const[notes,setNotes] = useState([]);
  const[showModal,setShowModal] = useState(false);
  const[title,setTitle] = useState("");
  const[description,setDescription] = useState("");
  const[editing,setEditing] = useState(null)
  const[searchQuery,setSearchQuery] = useState("");


  useEffect(() =>{
    try {
      const helper = async () =>{
        const response = await axios.get('http://localhost:3000/api/notes')
        setNotes(response.data);
      }
      helper()
    } catch (error) {
      console.log(error);
    }
  },[])
  console.log(notes);
  
  const deleteNote = async (id) => {
    try {
    // 1. Permanently delete it from the backend database
    await axios.delete(`http://localhost:3000/api/notes/${id}`);
    
    // 2. Trigger the frontend re-render by updating the state directly!
    setNotes(notes.filter(note => note._id !== id));
    } catch (error) {
      console.error(error);
    }
  }

  const onSubmit = async() =>{
    const noteId = editing;
    try {
      const data = {
        "title" : title,
        "description" : description
      }
      if(!editing){
        const newNote = await axios.post('http://localhost:3000/api/notes',data);
        setNotes([...notes,newNote.data]);

      } else{
        const editNote = await axios.put(`http://localhost:3000/api/notes/${editing}`,data)
        console.log('edited');
        setNotes(notes.map((note) => note._id == noteId?editNote.data:note))

      }
      setShowModal(false);
      setEditing(false)
      setTitle('');
      setDescription("")
      console.log('created')
    } catch (error) {
      console.log(error);
    }
  }

  const onEdit = async(note) => {
      setTitle(note.title)
      setDescription(note.description)
      setShowModal(true);
      setEditing(note._id)
  }
  const filteredNotes = notes.filter((note) => {
    const noteTitle = note.title?note.title.toLowerCase() : "";
    const noteDes = note.description? note.description.toLowerCase() : "";

    const searched = searchQuery? searchQuery.toLowerCase(): "";

    return noteTitle.includes(searched) || noteDes.includes(searched);

  })
  const handleCancel = () =>{
    setDescription('')
    setEditing(null)
    setShowModal(false)
    setTitle('')
  }
  return (
    <>
    <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery}/>
    <div className='pt-20 pb-4 text-center text-6xl'>
        Your Notes
    </div>
    <div className='grid grid-cols-3 gap-4 m-2 py-5 px-5'>
      {
      filteredNotes.map((note) => (
        <NotesCard key={note._id} id={note._id} title={note.title} description = {note.description} date={note.createdAt} handleDelete = {() => deleteNote(note._id)} handleEdit = {() => onEdit(note)}/>
      ))
      }
      {
        filteredNotes.length === 0 && notes.length > 0 && (
          <div className='col-span-3 text-center'>
            No result found
          </div>
        )
      }
      {
        notes.length === 0 && (
          <div className='col-span-3 text-center'>
            No Notes added. Click the + button to add a new note
          </div>
        )
      }
    </div>
    <button className='hover:scale-105 hover:bg-blue-400 text-6xl bg-blue-300 border rounded-sm p-2 px-2.5 pb-3 fixed right-0 bottom-0' onClick={() => {setEditing(null);setShowModal(true)}}>+</button>
      {showModal && (
        <div className='fixed bg-black/50 inset-0 z-50 flex justify-center items-center'>
            <div className='bg-white w-full max-w-160 p-6 h-9/12 rounded-lg relative'>
              <button onClick={handleCancel} className='absolute top-4 right-4'>X</button>
              <div className='flex flex-col h-80 my-1.5 mx-1.5'>
                <h2 className='text-3xl text-center mb-2.5'>Enter your task here</h2>
                <div className='flex flex-col gap-2 justify-center'><span className='ml-1'>Title</span><input value={title} onChange={(e) => setTitle(e.target.value)} placeholder='Enter the Title' className='w-full mb-8 p-1 border rounded-sm'/></div>
                <div className='flex flex-col gap-2 justify-center'><span className='ml-1'>Description</span><textarea rows={6} value={description} onChange={(e) => setDescription(e.target.value)}placeholder='Enter the note' className='ml-1 p-1 border rounded-sm'/></div>
              </div>
              <div>
                <button className='ml-1 mt-7 mb-1 p-1 border ' onClick={onSubmit}>Submit</button>
              </div>
            </div>
        </div>
      )}
    </>
  )
}

export default Home
