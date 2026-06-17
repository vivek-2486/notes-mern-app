import React from 'react'
import Navbar from '../components/Navbar'
import NotesCard from '../components/NotesCard'
import { useState } from 'react'
import { useEffect } from 'react';
import axios from 'axios';
import { use } from 'react';


function Dashboard() {

  const[notes,setNotes] = useState([]);
  const[showModal,setShowModal] = useState(false);
  const[title,setTitle] = useState("");
  const[description,setDescription] = useState("");
  const[editing,setEditing] = useState(null)
  const[searchQuery,setSearchQuery] = useState("");

  const server = 'https://notes-mern-app-tr7w.onrender.com/api.notes';

  useEffect(() =>{
    try {
      const token = localStorage.getItem('token');
      const helper = async () =>{
        const response = await axios.get(server,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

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
    const token = localStorage.getItem('token');
    await axios.delete(`${server}/${id}`,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
    
    // 2. Trigger the frontend re-render by updating the state directly!
    setNotes(notes.filter(note => note._id !== id));
    } catch (error) {
      console.error(error);
    }
  }

  const onSubmit = async() =>{
    const noteId = editing;
    try {
      const token = localStorage.getItem('token');
      const data = {
        "title" : title,
        "description" : description
      }
      if(!editing){
        const newNote = await axios.post(server,data,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setNotes([...notes,newNote.data]);

      } else{
        const editNote = await axios.put(`${server}/${editing}`,data,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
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
  <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

  <div className="pt-24 pb-6 text-center text-4xl font-extrabold text-yellow-700 tracking-tight">
    Your Notes
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-7xl mx-auto p-6">
    {filteredNotes.map((note) => (
      <NotesCard
        key={note._id}
        id={note._id}
        title={note.title}
        description={note.description}
        date={note.createdAt}
        handleDelete={() => deleteNote(note._id)}
        handleEdit={() => onEdit(note)}
      />
    ))}

    {filteredNotes.length === 0 && notes.length > 0 && (
      <div className="col-span-full text-center py-10 text-yellow-600 font-medium">
        No results found
      </div>
    )}

    {notes.length === 0 && (
      <div className="col-span-full text-center py-16 text-yellow-700 font-medium bg-yellow-100 rounded-2xl border-2 border-dashed border-yellow-300 m-4">
        No Notes added. Click the + button to add a new note
      </div>
    )}
  </div>

  <button
    className="fixed right-6 bottom-6 w-14 h-14 bg-yellow-500 hover:bg-yellow-600 text-white text-3xl font-light rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 active:scale-95"
    onClick={() => {
      setEditing(null);
      setShowModal(true);
    }}
  >
    +
  </button>

  {showModal && (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex justify-center items-center p-4">
      <div className="bg-white border border-yellow-200 text-gray-800 w-full max-w-md p-6 rounded-2xl shadow-xl relative">

        <button
          onClick={handleCancel}
          className="absolute top-4 right-4 text-yellow-600 hover:text-yellow-800 text-lg font-medium"
        >
          &times;
        </button>

        <div className="flex flex-col gap-4 mt-2">
          <h2 className="text-2xl font-bold text-yellow-900 text-center mb-2">
            {editing ? "Edit Note" : "Add New Note"}
          </h2>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-yellow-800 ml-1">
              Title
            </label>

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter the Title"
              className="w-full p-3 border border-yellow-300 rounded-xl outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-yellow-800 ml-1">
              Description
            </label>

            <textarea
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter the note..."
              className="w-full p-3 border border-yellow-300 rounded-xl outline-none focus:ring-2 focus:ring-yellow-400 resize-none"
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            className="w-full sm:w-auto bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-6 py-2.5 rounded-xl transition"
            onClick={onSubmit}
          >
            Save Note
          </button>
        </div>

      </div>
    </div>
  )}
</>
  )
}

export default Dashboard
