import { useEffect, useState } from "react";
import InventoryTable from "../components/InventoryTable";
import AlertPanel from "../components/AlertPanel";
import API from "../services/api";

function AdminDashboard({ setPage }) {

  const [items,setItems] =
  useState([]);

  useEffect(() => {

    API.get("/inventory")
      .then(res =>
        setItems(res.data)
      );

  }, []);

  return (

    <div className="container">

      <button
        onClick={() =>
        setPage("store")}
      >
        Back
      </button>

      <h1>
        Admin Dashboard
      </h1>

      <div className="stats">

        <div className="stat">
          Products:
          {items.length}
        </div>

        <div className="stat">
          Alerts:
          {
            items.filter(
             i=>i.needsReorder
            ).length
          }
        </div>

      </div>

      <AlertPanel
        items={items}
      />

      <InventoryTable
        items={items}
      />

    </div>

  );
}

export default AdminDashboard;