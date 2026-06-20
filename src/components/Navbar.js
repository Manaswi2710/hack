function Navbar({ setPage }) {
  return (
    <nav className="navbar">

      <h2>
        Smart Inventory
      </h2>

      <button
        onClick={() =>
          setPage("login")
        }
      >
        Admin Login
      </button>

    </nav>
  );
}

export default Navbar;