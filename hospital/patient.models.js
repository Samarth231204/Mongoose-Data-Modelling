import mongoose, { model } from "mongoose";
const patientSchema = new model.Schema ({
    name: {
        required: true,
        type: String,
    },
    patient_id: {
        required: true,
        unique: true,
        type: String
    },
    doctor_assigned: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Doctor"
    },
    medical_history: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "MedicalRecord"
    },
}, {timstamps:true})
export const Patient = mongoose.model("Patient", patientSchema)