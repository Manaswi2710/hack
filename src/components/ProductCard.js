import API from "../services/api";

function ProductCard({ item }) {

  const buyItem = async () => {

    try {

      await API.post("/order", {
        itemId: item._id,
        quantityOrdered: 1
      });

      alert("Order placed");

      window.location.reload();

    } catch (err) {

      alert("Out of stock");

    }

  };

  return (

    <div className="card">

      <h3>{item.name}</h3>

      <p>
        Stock:
        {item.currentStock}
      </p>

      <button
        onClick={buyItem}
      >
        Add To Cart
      </button>

    </div>

  );
}

export default ProductCard;