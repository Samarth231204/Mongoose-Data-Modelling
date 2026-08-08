import mongoose from "mongoose";

const medicalRecordSchema = new model.Schema({}, {timestamps: true});

export const MedicalRecord = mongoose.model("MedicalRecord", medicalRecordSchema);