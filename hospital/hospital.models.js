import mongoose from "mongoose";

const hospitalSchema = new model.Schema({
    hospitalId: {
        type: String,
        required: true,
        unique: true
    }, 
    location: {
        type: String,
        required: true,
        
    },
    hospital_name: {
        type: String,
        required: true
    },

}, {timestamps: true});

export const Hospital = mongoose.model("Hospital", hospitalSchema);
