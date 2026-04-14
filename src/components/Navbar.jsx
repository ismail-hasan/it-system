import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="bg-blue-600 text-white p-4">
      <div className="max-w-4xl mx-auto flex justify-between">
        <h1 className="font-bold text-lg">IT Support</h1>

        <div className="flex gap-4">
          <Link to="/">Home</Link>
          <Link to="/post">Post</Link>
        </div>
      </div>
    </div>
  );
}

export default Navbar;