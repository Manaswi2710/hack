import { useState } from "react";
import Store from "./pages/Store";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

function App() {

  const [page, setPage] = useState("store");

  return (
    <>
      {page === "store" && (
        <Store setPage={setPage} />
      )}

      {page === "login" && (
        <AdminLogin setPage={setPage} />
      )}

      {page === "dashboard" && (
        <AdminDashboard setPage={setPage} />
      )}
    </>
  );
}

export default App;