import React, { useState, useEffect } from "react";
import { axiosInstance } from "../../utils/axiosInstance";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import { assets } from "../../assets/assets";

const AddTeamMember = () => {
  const [formData, setFormData] = useState({
    name: "",
    title: "",
    email: "",
    phone: "",
    password: "",
    description: "",
    role: "member",
    profileimage: null,
  });
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      const fetchMember = async () => {
        try {
          const res = await axiosInstance.get(`/team-member/get/${id}`);
          const data = res.data.data;
          setFormData({
            name: data.name,
            title: data.title,
            email: data.email,
            phone: data.phone,
            password: "",
            description: data.description,
            role: data.role || "member",
            profileimage: null,
          });
          setPreview(data.profileimage); 
        } catch (error) {
          console.error(error);
          toast.error("Failed to load member");
        }
      };
      fetchMember();
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, [name]: files[0] });
      setPreview(URL.createObjectURL(files[0]));
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);

      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        if (formData[key]) data.append(key, formData[key]);
      });

      let response;
      if (id) {
        response = await axiosInstance.put(`/team-member/update/${id}`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        response = await axiosInstance.post("/team-member/create", data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      toast.success(response.data.message);
      navigate("/team-member");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.error || "Failed to save member");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-6 max-w-lg mx-auto space-y-4"
      >
        <h2 className="text-xl text-center font-semibold mb-4">
          {id ? "Edit Team Member" : "Add Team Member"}
        </h2>

        <div className="flex justify-center">
          <label
            htmlFor="profileimage"
            className="relative cursor-pointer group"
          >
            <img
              src={preview || assets.ProfilePlaceholder}
              alt="profile preview"
              className="w-24 h-24 rounded-full object-cover border shadow"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-xs">
              Change
            </div>
            <input
              type="file"
              id="profileimage"
              name="profileimage"
              onChange={handleChange}
              accept="image/*"
              className="hidden"
            />
          </label>
        </div>

        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Name"
          required
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Title"
          required
          className="w-full border p-2 rounded"
        />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          required
          className="w-full border p-2 rounded"
          disabled={!!id} 
        />
        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Phone"
          required
          className="w-full border p-2 rounded"
        />

        {!id && (
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            required
            className="w-full border p-2 rounded"
          />
        )}

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Description"
          className="w-full border p-2 rounded"
        />
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        >
          <option value="member">Member</option>
          <option value="admin">Admin</option>
        </select>

        <button
          type="submit"
          disabled={loading}
          className="bg-black text-white py-2 px-4 rounded w-full"
        >
          {loading ? "Saving..." : "Save Member"}
        </button>
      </form>
    </div>
  );
};

export default AddTeamMember;
