const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please enter your name'],
  },
  email: {
    type: String,
    required: [true, 'Please enter your email'],
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: [true, 'Please enter your password'],
    minlength: 6,
  },
  phoneNumber: {
    type: String,
    required: function() {
        return !this.authProvider; // required only for normal signup
    },
  },
  role: {
    type: String,
    enum: ['customer','broker', 'admin'],
    default: 'customer',
  },
  profilePic: {
    type: String,
    default: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
  },
  location: {
    type: String, 
    default: '',
  },
  googleId: { type: String, default: null },    // store Google sub id (optional)
  authProvider: { type: String, enum: ['local','google'], default: 'local' }, // to identify auth method
  savedProperties: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Property', 
    },
  ],
}, { timestamps: true });

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next(); 
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
