function AdminLogin({ setPage }) {

  const login = () => {

    localStorage.setItem(
      "token",
      "admin-token"
    );

    setPage("dashboard");

  };

  return (

    <div className="login">

      <h1>
        Admin Login
      </h1>

      <input
        placeholder="Email"
      />

      <input
        placeholder="Password"
        type="password"
      />

      <button
        onClick={login}
      >
        Login
      </button>

    </div>

  );
}

export default AdminLogin;