import mongoose from "mongoose";

const doctorSchema = new model.Schema({
    hospitals: [hospitalSchema],
    name: {
        type: String,
        required: true
    },
    doctor_Id: {
        type: String,
        required: true,
        unique: true
    },
    patients: [patientSchema],
}, {timestamps: true});

export const Doctor = mongoose.model("Doctor", doctorSchema);