import infoModel from "../models/info.model.js";
import { contactTemplate } from "../templates/contactTemplate.js";
import { sendEmail } from "../utils/sendEmail.js";

export const createinfo = async (req, res) => {
  const { title, name, email, phone, address, description } = req.body;

  // Validate required fields
  if (!title || !name || !email || !phone || !address || !description) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    // Save data to DB
    const newInfo = await infoModel.create({
      title,
      name,
      email,
      phone,
      address,
      description
    });

    // Send email notification to your email
    await sendEmail(
      process.env.MY_EMAIL, 
      "New Contact Form Submission",
      contactTemplate({ title, name, email, phone, address, description })
    );

    // Respond to client
    res.status(201).json({
      success: true,
      message: "Info saved and email sent successfully",
      data: newInfo
    });
  } catch (error) {
    console.error("Error creating info:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};



export const getAllInfo  = async(req ,res)=>{
try {
  const info =await infoModel.find();
  if(!info || info.length === 0) {
    return res.status(404).json({ message: "No info found" });
  }
  res.status(200).json({
    message: "Info fetched successfully",
    data: info
  });
} catch (error) {
  console.error("Error fetching info:", error);
  res.status(500).json({ message: "Internal server error" });
}
}
export const getInfoByID  = async(req ,res)=>{
 const {id}= req.params;
 try {
  const info =await infoModel.findById(id);
  if(!info) {
    return res.status(404).json({ message: "Info not found" });
  }
  res.status(200).json({
    message: "Info fetched successfully",
    data: info
  });
 } catch (error) {
  console.error("Error fetching info:", error);
  res.status(500).json({ message: "Internal server error" });
 }

}


export const deleteinfo  = async(req ,res)=>{
  const {id}= req.params;
  try {
    const deletedInfo = await infoModel.findByIdAndDelete(id);
    if(!deletedInfo) {
      return res.status(404).json({ message: "Info not found" });
    }
    res.status(200).json({
      message: "Info deleted successfully",
      data: deletedInfo
    });
  } catch (error) {
    console.error("Error deleting info:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}




