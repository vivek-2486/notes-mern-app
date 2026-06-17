import mongoose from "mongoose";
import noteScheme from "../models/noteSchema.js";

export async function insertNote(req,res) {
    try {
        const loggedId = req.user.id;
        const {title , description} = req.body;
        const note = await noteScheme.create({
            title,
            description,
            userId: loggedId
        })
        console.log("created");
        res.status(201).json(note);
    } catch (error) {
        console.log(error);
        res.status(500).json({message : error.message});
    }
}

export async function getNotes(req,res){
    try {
        const loggedId = req.user.id;
        const notes = await noteScheme.find({userId : loggedId})
        console.log(notes);
        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({message : error.message});
    }
}
export async function getNote(req,res){
    try {
        const id = req.params.id;
        const loggedId = req.user.id;
        const note = await noteScheme.findById({
            id,
            loggedId
        });
        res.send(200).json(note);
    } catch (error) {
        res.status(500).json({message : error.message})
    }
}
export async function deleteNotes(req,res){
    try {
        const loggedId = req.user.id;
        const noteId = req.params.id;
        const note = await noteScheme.findOneAndDelete({
            _id: noteId,
            userId: loggedId
        });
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
        const {title , description} = req.body;
        const loggedId = req.user.id;
        const note = await noteScheme.findOneAndUpdate({_id: noteId, userId: loggedId},{title,description},{new:true, runValidators: true});
        res.status(200).json(note);
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}