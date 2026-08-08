import mongoose from "mongoose";

const doctorSchema = new model.Schema({}, {timestamps: true});

export const Doctor = mongoose.model("Doctor", doctorSchema);