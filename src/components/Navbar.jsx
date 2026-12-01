import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { removeUser } from "../utils/userSlice";
import axios from "../utils/api";
import { BASE_URL } from "../utils/constant";
import { Link } from 'react-router';

const Navbar = () => {
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post(
        `${BASE_URL}/logout`,
        {},
        {
          withCredentials: true,
        }
      );
      // Clear user from Redux store
      dispatch(removeUser());
      // Redirect to login page
      navigate("/login");
    } catch {
      console.error("Logout failed. Please try again.");
    }
  };

  return (
    <div className="navbar bg-base-100 shadow-sm px-4">
      <div className="flex-1">
        <Link to="/"   className="btn btn-ghost text-xl cursor-pointer">
          🔥 DevTinder
        </Link>
      </div>

      <div className="flex gap-3 items-center">
        {user ? (
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium">Welcome, {user.firstName}!</span>

            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                <div className="w-10 rounded-full border border-base-300">
                  <img
                    alt={user.firstName}
                    src={user.photoUrl}
                  />
                </div>
              </div>

              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-200 rounded-box z-10 mt-3 w-52 p-2 shadow-lg border border-base-300"
              >
                <li>
                  <Link to="/profile" className="justify-between">
                    Profile
                    <span className="badge badge-primary">New</span>
                  </Link>
                </li>
                <li>
                  <Link to="/connection" className="justify-between">
                    Connection
                   
                  </Link>
                </li>
                <li>
                  <Link to="/request" className="justify-between">
                    Request
                    
                  </Link>
                </li>
                <li>
                  <Link to="/premium" className="justify-between">
                    Premium💸
                    
                  </Link>
                </li>
                
                <li>
                  <button onClick={handleLogout} className="text-error font-semibold">
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="btn btn-primary btn-sm"
          >
            Login
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
