import { Link } from "react-router-dom";

interface NavbarProps {
    onLogout: () => void;
}

const Navbar = ({ onLogout }: NavbarProps) => {

  return (
    <nav className="flex items-center justify-between bg-gray-900 px-6 py-4 text-white">
      <div className="text-xl font-bold ">
        <Link to="/dashboard"> ExpenseTracker</Link>
      </div>
      <ul className="hidden md:flex gap-20 text-sm font-medium">
        <Link to="/dashboard" >Dashboard</Link>
        <Link to="/today" >Today</Link>
        <Link to="/add" >Add Expenses</Link>
      </ul>
        <button onClick={() => onLogout()} className="rounded bg-red-500 px-4 py-2 text-sm hover:bg-red-600">
          Logout
        </button>
    </nav>
  );
};

export default Navbar;
