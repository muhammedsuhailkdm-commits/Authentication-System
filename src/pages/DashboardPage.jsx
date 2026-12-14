
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function DashboardPage() {

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8">

        <div className="flex justify-between items-center mb-8">

          <h1 className="text-3xl font-bold">
            Dashboard
          </h1>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600"
          >
            Logout
          </button>

        </div>

        

        <div className="mt-8 space-y-4">

          <div className="bg-gray-100 p-4 rounded-lg">
            <p className="text-gray-500 text-sm">Username</p>
            <p className="font-semibold">{user.username}</p>
          </div>

          <div className="bg-gray-100 p-4 rounded-lg">
            <p className="text-gray-500 text-sm">Email</p>
            <p className="font-semibold">{user.email}</p>
          </div>

          

        </div>

      </div>

    </div>
  );
}

export default DashboardPage;
