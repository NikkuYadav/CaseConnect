import { useState, useEffect } from "react";
import { FiUsers, FiMoreVertical, FiEdit2, FiTrash2 } from "react-icons/fi";
import { axiosInstance } from "../../utils/axiosInstance";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const TeamMember = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [menuOpen, setMenuOpen] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const navigate = useNavigate();

  const fetchTeamMembers = async () => {
    try {
      const response = await axiosInstance.get("/team-member/get-all");
      setTeamMembers(response.data.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch team members");
    }
  };

  const handleDelete = async () => {
    try {
      await axiosInstance.delete(`/team-member/delete/${confirmDelete}`);
      toast.success("Member deleted successfully");
      setConfirmDelete(null);
      fetchTeamMembers();
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete member");
    }
  };

  useEffect(() => {
    fetchTeamMembers();
  }, []);

  return (
    <div>
      <div className="px-4 py-2 shadow sticky bg-white z-10 flex justify-between items-center">
        <h2 className="font-semibold text-xl flex items-center gap-2">
          <FiUsers className="text-primary cursor-pointer" /> Team Member
        </h2>
        <button
          className="bg-black text-white px-4 py-2 rounded-lg font-medium cursor-pointer"
          onClick={() => navigate("/team-member/add")}
        >
          Add TeamMember
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4">
        {teamMembers.map((member) => (
          <div
            key={member._id}
            className="relative bg-white shadow rounded-lg p-4 flex flex-col items-center"
          >
            <img
              src={member.profileimage}
              alt={member.name}
              className="w-24 h-24 rounded-full object-cover mb-3"
            />

            <h2 className="font-bold">{member.name}</h2>
            <p className="text-sm text-gray-600">{member.title}</p>
            <p className="text-xs text-gray-500">{member.email}</p>
            <p className="text-xs text-gray-500">{member.phone}</p>

            <div className="absolute top-3 right-3">
              <button
                className="p-1 rounded-full hover:bg-gray-100"
                onClick={() =>
                  setMenuOpen(menuOpen === member._id ? null : member._id)
                }
              >
                <FiMoreVertical />
              </button>

              {menuOpen === member._id && (
                <div className="absolute right-0 mt-2 w-32 bg-white shadow-md rounded-md z-20">
                  <button
                    onClick={() => navigate(`/team-member/edit/${member._id}`)}
                    className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 w-full text-sm"
                  >
                    <FiEdit2 /> Edit
                  </button>
                  <button
                    onClick={() => setConfirmDelete(member._id)}
                    className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 w-full text-sm text-red-600"
                  >
                    <FiTrash2 /> Delete
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {confirmDelete && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-80 h-48 text-center">
            <h3 className="text-lg font-semibold mb-4">Confirm Deletion</h3>
            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to delete this team member? This action
              cannot be undone.
            </p>
            <div className="flex justify-between gap-4">
              <button
                onClick={() => setConfirmDelete(null)}
                className="flex-1 border border-gray-300 rounded-lg py-2"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 bg-red-600 text-white rounded-lg py-2"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamMember;
