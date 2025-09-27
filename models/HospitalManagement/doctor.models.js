import mongoose from "mongoose"

const hoursSchema  = new mongoose.Schema({
  hospital: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Hospital",
    required: true,
  },
  day: {
    type: String, // e.g. "Monday"
    required: true,
  },
  startTime: {
    type: String, // e.g. "09:00 AM"
    required: true,
  },
  endTime: {
    type: String, // e.g. "05:00 PM"
    required: true,
  },
  totalHours: {
    type: Number, // optional
  },
}, { _id: false });

const doctorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  salary:{
    type: String,
    required: true
  },
  qualifications: {
    type: String,
    required: true
  },
  experienceInYears:{
    type:Number,
    default:0
  },
  worksInHospitals:[ 
    {
     type: mongoose.Schema.Types.ObjectId,
     ref: 'Hospital'
    },
  ],
  hoursInHospital:[hoursSchema],  //  added working hours schema here
},
  {timestamps:true}
);

export const Doctor = mongoose.model("doctor",doctorSchema);
