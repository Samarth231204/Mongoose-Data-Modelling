import mongoose from "mongoose";

const patientSchema = new model.Schema({}, {timestamps: true});

export const Patient = mongoose.model("Patient", patientSchema); 