import mongoose from "mongoose";
import noteScheme from "../models/noteSchema.js";

export async function insertNote(req,res) {
    console.log(req.body)
    try {
        const note = await noteScheme.create(req.body)
        console.log("created");
        res.status(201).json(note);
    } catch (error) {
        console.log(error);
        res.status(500).json({message : error.message});
    }
}

export async function getNotes(req,res){
    try {
        const notes = await noteScheme.find()
        console.log(notes);
        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({message : error.message});
    }
}
export async function getNote(req,res){
    try {
        const id = req.params.id;
        const note = await noteScheme.findById(id);
        res.send(200).json(note);
    } catch (error) {
        res.status(500).json({message : error.message})
    }
}
export async function deleteNotes(req,res){
    try {
        const noteId = req.params.id;
        const note = await noteScheme.findByIdAndDelete(noteId);
       res.status(200).json({
        message: "Deleted successfully"
        });
    } catch (error) {
        console.error("🔴 DATABASE ERROR:", error); // ◄ Add this temporarily!
        res.status(500).json({ message: error.message });
    }
}

export async function editNote(req,res) {
    try {
        const noteId = req.params.id;
        const newField = req.body;
        const note = await noteScheme.findByIdAndUpdate(noteId,newField,{new:true, runValidators: true});
        res.status(200).json(note);
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}