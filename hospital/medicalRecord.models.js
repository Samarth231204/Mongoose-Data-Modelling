import mongoose from "mongoose";

const medicalRecordSchema = new model.Schema({
    patient_name: {
        type: String,
        required: true
    },
    
}, {timestamps: true});

export const MedicalRecord = mongoose.model("MedicalRecord", medicalRecordSchema);