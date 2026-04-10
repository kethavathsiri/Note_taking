import mongoose from "mongoose";

//1 -> craete a schema
//2 -> create a model from schema

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        require: true
    },
    content: {
        type: String,
        require: true
    },
},
    { timestamps: true }
);

// mongodb provides time stamp by default
// this is used to check notes modified date/craeted date


//created Note model of "noteSchema" type
const Note = mongoose.model("Note", noteSchema);

export default Note;