import TeamMember from "../models/teamMember.model.js";
import cloudinary from "../utils/cloudinary.js";
import { generateToken } from "../utils/generateToken.js";

export const createTeamMember = async (req, res) => {
  try {
    const { name, title, email, phone,password, description , role } = req.body;

    // 1️⃣ Check if file exists
    if (!req.file || !req.file.buffer) {
      console.error("No file received:", req.file);
      return res.status(400).json({ error: "Profile image is required" });
    }
    if(!password)
    {
      return res.status(400).json({ error: "Password is required" });
    }

    console.log("File received:", req.file.originalname);
    console.log("Buffer size:", req.file.buffer.length);

    // 2️⃣ Upload to Cloudinary
    const uploadResult = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "team-members", resource_type: "image" }, // ensure it's image
        (error, result) => {
          if (error) {
            console.error("Cloudinary upload error:", error);
            return reject(error);
          }
          resolve(result);
        }
      );
      stream.end(req.file.buffer);
    });

    console.log("Cloudinary URL:", uploadResult.secure_url);

    // 3️⃣ Save to MongoDB
    const newMember = new TeamMember({
      name,
      title,
      email,
      phone,
      description,
      password,
      profileimage: uploadResult.secure_url,
      role
    });

    await newMember.save();

    res.status(201).json({
      message: "Team member created successfully",
      data: newMember,
    });
  } catch (error) {
    console.error("Controller error:", error);
    res.status(500).json({ error: error.message });
  }
};

export const getAllTeams = async(req , res)=>{
    try {
    const teamMembers = await TeamMember.find();
    res.status(200).json({
      message: "All team members fetched successfully",
      data: teamMembers,
    });
    } catch (error) {
    console.error("Error fetching team members:", error);
    res.status(500).json({ error: "Internal server error" });
    }
}
export const updateTeamMeamber = async(req , res)=>{
   try {
     const {id} = req.params;
        const { name, title, email, phone, description } = req.body;
        const updatedData = { name, title, email, phone, description };
        if (req.file && req.file.buffer) {
            const uploadResult = await new Promise((resolve, reject) => {
                const stream = cloudinary.uploader.upload_stream(
                    { folder: "team-members", resource_type: "image" },
                    (error, result) => {
                        if (error) return reject(error);
                        resolve(result);
                    }
                );
                stream.end(req.file.buffer);
            });
            updatedData.profileimage = uploadResult.secure_url;
        }
        const updatedMember = await TeamMember.findByIdAndUpdate(id, updatedData, { new: true });
        if (!updatedMember) {
            return res.status(404).json({ message: "Team member not found" });
        }
        res.status(200).json({
            message: "Team member updated successfully",
            data: updatedMember,
        });

   } catch (error) {
    console.error("Error updating team member:", error);
    res.status(500).json({ error: "Internal server error" });
   }



}
export const deleteTeamMeamber = async(req , res)=>{
  try {
    const { id } = req.params;
    const deletedMember = await TeamMember.findByIdAndDelete(id);
    if (!deletedMember) {
      return res.status(404).json({ message: "Team member not found" });
    }
    res.status(200).json({
      message: "Team member deleted successfully",
      data: deletedMember,
    });
  } catch (error) {
    console.error("Error deleting team member:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}
export const getTeamMeamberById = async(req , res)=>{
  try {
    const { id } = req.params;
    const teamMember = await TeamMember.findById(id);
    if (!teamMember) {
      return res.status(404).json({ message: "Team member not found" });
    }
    res.status(200).json({
      message: "Team member fetched successfully",
      data: teamMember,
    });
  } catch (error) {
    console.error("Error fetching team member:", error);
    res.status(500).json({ error: "Internal server error" });
  } 
}

export const teamMembersignup= async(req,res)=>{
  try {
      const { name, title, email, phone, description, password } = req.body;

    if (!req.file) return res.status(400).json({ error: "Profile image is required" });

    const existing = await TeamMember.findOne({ email });
    if (existing) return res.status(400).json({ error: "Email already registered" });
      const uploadResult = await new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
              { folder: "team-members", resource_type: "image" },
              (error, result) => {
                  if (error) return reject(error);
                  resolve(result);
              }
          );
          stream.end(req.file.buffer);
      });

      const newMember = new TeamMember({
          name,
          title,
          email,
          phone,
          description,
          profileimage: uploadResult.secure_url,
          password, 
          role:"admin"
      });

      await newMember.save();

      res.status(201).json({
          message: "Team member registered successfully",
          data: newMember,
      });
  } catch (error) {
      console.error("Error during team member signup:", error);
      res.status(500).json({ error: "Internal server error" });
  }
}


export const teamMemberLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    // Find team member by email
    const teamMember = await TeamMember.findOne({ email });
    if (!teamMember) {
      return res.status(404).json({ error: "Team member not found" });
    }

    // Compare passwords
    const isMatch = await teamMember.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid password" });
    }
    const token=generateToken(teamMember._id);

    // Respond with team member data (excluding password)
    res.status(200).json({
      message: "Login successful",
      data: {
        id: teamMember._id,
        name: teamMember.name,
        title: teamMember.title,
        email: teamMember.email,
        phone: teamMember.phone,
        description: teamMember.description,
        profileimage: teamMember.profileimage,
        role: teamMember.role,
        token, 
      },
    });
  } catch (error) {
    console.error("Error during login:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}