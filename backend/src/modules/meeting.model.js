import mongoose, { Schema } from "mongoose";

const meetingSchema = new Schema({
  user_id: { type: String },
  meetingCode: { type: String, required: true },
  date: { type: Date, default: Date.now, required: true },
});


const Meeting = mongoose.model("Meeting", meetingSchema);

export { Meeting }; //This is used when we need to send multiple things from the database 
//export default {Meeting}; //This is used when we need to export indiviual data