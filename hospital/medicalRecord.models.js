import mongoose from "mongoose";

const medicalRecordSchema = new model.Schema({
    patient_name: {
        type: String,
        required: true
    },
    Blood_Group: {
        type: String,
        required: true,
        enum: ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"]
    },
    medical_history: {
        type: String,
    }
    
}, {timestamps: true});

export const MedicalRecord = mongoose.model("MedicalRecord", medicalRecordSchema);