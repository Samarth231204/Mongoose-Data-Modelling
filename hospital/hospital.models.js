import mongoose from "mongoose";

const hospitalSchema = new model.Schema({}, {timestamps: true});

export const Hospital = mongoose.model("Hospital", hospitalSchema);
