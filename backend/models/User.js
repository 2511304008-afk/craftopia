const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    phone: { type: String, default: '' },
    avatar: {
      type: String,
      default:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuA_U5B8FkziXH3eTyHbtYc9QnUeEsc3OibjsKk9lVb8FeBMf7m-8g4C7F_IZHnbfqaRTkInTCiMW-hDETTcoTLdE2SFED1WJ8qh6YNEsfjSO7UiW0CucJN-8muz9AYetVyXVnM5_lKELUC_CS99aoc3rkJwKxfYKmfajffNPW4v3LxrK_6NNIh7gqDFtSP7IU9Nuwk1AUZwNFDtMWg7JGG1tOx5rB3qH7AZJ3iMN84',
    },
    role: { type: String, enum: ['customer', 'artisan', 'admin'], default: 'customer' },
  },
  { timestamps: true }
);

userSchema.methods.comparePassword = async function comparePassword(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.passwordHash);
};

userSchema.methods.toSafeJSON = function toSafeJSON() {
  return {
    id: this._id,
    name: this.name,
    email: this.email,
    phone: this.phone,
    avatar: this.avatar,
    role: this.role,
    createdAt: this.createdAt,
  };
};

module.exports = mongoose.model('User', userSchema);
