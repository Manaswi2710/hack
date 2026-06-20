import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import API from "../services/api";

function Store({ setPage }) {

  const [items, setItems] = useState([]);

  useEffect(() => {

    API.get("/inventory")
      .then(res =>
        setItems(res.data)
      );

  }, []);

  return (
    <>
      <Navbar setPage={setPage} />

      <div className="grid">

        {items.map(item => (

          <ProductCard
            key={item._id}
            item={item}
          />

        ))}

      </div>
    </>
  );
}

export default Store;