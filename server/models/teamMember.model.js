import mongoose from "mongoose";
import bcrypt from "bcrypt";

const teamMemberSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  title: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, unique: true },
  phone: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  profileimage: { type: String, required: true },
  password: { type: String, required: true }, 
  role: { type: String, enum: ["admin", "member"], default: "member" }, 
}, {
  timestamps: true,
});

// Hash password before saving
teamMemberSchema.pre("save", async function(next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Method to compare password
teamMemberSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

const TeamMember = mongoose.model("TeamMember", teamMemberSchema);
export default TeamMember;
