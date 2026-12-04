import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    organizer: { type: String, required: true },
    title: { type: String, required: true },
    date: { type: Date, required: true },
    price: { type: Number, required: true, min: 0 },
    capacity: { type: Number, required: true, min: 1 },
  },
  {
    timestamps: true,
  },
);

export const EventModel = mongoose.model("Event", eventSchema);
