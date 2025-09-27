import mongoose from 'mongoose';

const userSchema = new mongoose.Schema( //data stores in this object
  {
    //  username: String,
    //  email: String,
    //  isActive: Boolean  (OR)
    username: {
      type: String,
      required: true, // important to check
      unique: true, //unique username
      lowercase: true, //must be lowercase
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export const User = mongoose.model('User', userSchema); // kya model banao oor kis kai base pai banao

//mongo will convert User into only users (means get cconverted intoplural with lowercase)
