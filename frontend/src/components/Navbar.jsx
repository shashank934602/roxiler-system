import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { FaYenSign } from "react-icons/fa";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate(); // add this

  const handleLogout = () => {
    logout(); // clear user & token
    navigate("/login"); // redirect to login
  };

  return (
    <nav className="bg-base-200 p-4 flex justify-between items-center">
      <div className="flex items-center gap-4">
        <Link to="/" className="font-bold text-lg">
          Store Rating
        </Link>
      </div>
      <div className="flex items-center gap-4">
        {user ? (
          <>
            <span className="font-medium">{user.name}</span>
            <Link to="/change-password" className="btn btn-sm btn-outline">
              Change Password
            </Link>
            <button onClick={handleLogout} className="btn btn-sm btn-primary">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-sm btn-primary">
              Login
            </Link>
            <Link to="/register" className="btn btn-sm btn-outline">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
