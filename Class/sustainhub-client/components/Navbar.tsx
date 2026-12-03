import Link from "next/link";

const Navbar = () => {
    return (
        <nav className="bg-gray-800 p-4">
            <div className="container">
                <p> Home </p>
            </div>
            <div className="navbar-nav ns-auto">
                <p>Dashboard</p>
                <p>About</p>
            </div>
        </nav>
    )
}

export default Navbar;