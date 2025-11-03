import React, { useEffect, useState } from "react";
import { axiosInstance } from "../utils/axiosInstance";

const Dashboard = () => {
  const [stats, setStats] = useState({
    users: 0,
    articles: 0,
    info: 0,
  });
  const [recentActivities, setRecentActivities] = useState([]);

  const fetchStats = async () => {
    try {
      const [teamRes, articleRes, infoRes] = await Promise.all([
        axiosInstance.get("/team-member/get-all"), 
        axiosInstance.get("/article/getAll"),
        axiosInstance.get("/info/get-all"),
      ]);

      setStats({
        users: teamRes.data.data.length,
        articles: articleRes.data.data.length,
        info: infoRes.data.data.length,
      });

      const activities = [];
      if (teamRes.data.data.length > 0) {
        activities.push(`${teamRes.data.data[0].name} joined as a team member`);
      }
      if (articleRes.data.data.length > 0) {
        activities.push(`New article: ${articleRes.data.data[0].title}`);
      }
      if (infoRes.data.data.length > 0) {
        activities.push(`New contact: ${infoRes.data.data[0].name}`);
      }

      setRecentActivities(activities);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-6">
        <div className="bg-white shadow rounded-lg p-4">
          <h3 className="text-gray-500">Team Members</h3>
          <p className="text-2xl font-bold">{stats.users}</p>
        </div>
        <div className="bg-white shadow rounded-lg p-4">
          <h3 className="text-gray-500">Articles</h3>
          <p className="text-2xl font-bold">{stats.articles}</p>
        </div>
        <div className="bg-white shadow rounded-lg p-4">
          <h3 className="text-gray-500">Contact Info</h3>
          <p className="text-2xl font-bold">{stats.info}</p>
        </div>
      </div>

      <div className="mt-6 bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
        {recentActivities.length > 0 ? (
          <ul className="space-y-2 text-gray-600">
            {recentActivities.map((activity, index) => (
              <li key={index} className="border-b pb-2 last:border-none">
                {activity}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No recent activity yet.</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
