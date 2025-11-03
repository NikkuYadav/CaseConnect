import React, { useEffect, useState } from "react";
import { FiInfo, FiTrash2 } from "react-icons/fi";
import { axiosInstance } from "../../utils/axiosInstance";
import { toast } from "react-toastify";

const Info = () => {
  const [info, setInfo] = useState([]);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const fetchInfo = async () => {
    try {
      const res = await axiosInstance.get("/info/get-all");
      setInfo(res.data.data);
    } catch (err) {
      toast.error("Failed to fetch info");
    }
  };

  useEffect(() => {
    fetchInfo();
  }, []);

  const handleDelete = async () => {
    try {
      await axiosInstance.delete(`/info/delete/${confirmDelete}`);
      toast.success("Info deleted");
      setConfirmDelete(null);
      fetchInfo();
    } catch (err) {
      toast.error("Failed to delete");
    }
  };

  return (
    <div className="space-y-2">
      <div className="px-4 py-2 shadow sticky bg-white z-10 flex justify-between items-center">
        <h2 className="font-semibold text-xl flex items-center gap-2">
          <FiInfo className="text-primary cursor-pointer" /> Info
        </h2>
      </div>

      {info.length === 0 ? (
        <p className="text-center text-gray-500 py-8">No info found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
          {info.map((a) => (
            <div
              key={a._id}
              className="bg-white rounded-2xl shadow-md p-5 flex flex-col justify-between hover:shadow-lg transition"
            >
              <div>
                <h3 className="text-lg font-bold text-gray-800">{a.title}</h3>
                <p className="text-sm text-gray-600 mt-1">By {a.name}</p>
                <p className="text-sm text-gray-500">
                  {a.email} <strong>|</strong> {a.phone}
                </p>
                <p className="mt-3 text-gray-700 text-sm"><strong>Description :</strong> {a.description}</p>
              </div>

              <div className="flex justify-end mt-4">
                <button
                  onClick={() => setConfirmDelete(a._id)}
                  className="text-red-600 hover:text-red-700 transition"
                >
                  <FiTrash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {confirmDelete && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-80 h-48 text-center">
            <h3 className="text-lg font-semibold mb-3">Confirm Deletion</h3>
            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to delete this info? This action cannot be
              undone.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setConfirmDelete(null)}
                className="flex-1 border border-gray-300 rounded-lg py-2 hover:bg-gray-100 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 bg-red-600 text-white rounded-lg py-2 hover:bg-red-700 transition"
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

export default Info;
