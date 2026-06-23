import { useEffect, useState } from "react";
import "./Cart.css";

function Cart() {
  const [cart, setCart] = useState([]);

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    city: "",
    address: "",
  });

  useEffect(() => {
    const savedCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    setCart(savedCart);
  }, []);

  const removeProduct = (index) => {
    const updatedCart = [...cart];

    updatedCart.splice(index, 1);

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
  };

  const total = cart.reduce(
    (sum, item) =>
      sum + Number(item.price),
    0
  );

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  };

  const confirmOrder = () => {
    if (
      !customer.name ||
      !customer.phone ||
      !customer.city ||
      !customer.address
    ) {
      alert(
        "Plotëso të gjitha të dhënat!"
      );
      return;
    }

    alert(
      "Porosia u konfirmua me sukses!"
    );

    localStorage.removeItem("cart");

    setCart([]);

    setCustomer({
      name: "",
      phone: "",
      city: "",
      address: "",
    });
  };

  return (
    <div className="cart-container">
      <h1 className="cart-title">
        🛒 Shporta Juaj
      </h1>

      {cart.length === 0 ? (
        <h2
          style={{
            textAlign: "center",
            color: "#666",
          }}
        >
          Shporta është bosh
        </h2>
      ) : (
        <>
          {cart.map((item, index) => (
            <div
              className="cart-card"
              key={index}
            >
              <img
                src={item.image}
                alt={item.name}
              />

              <div className="cart-info">
                <h3>{item.name}</h3>

                <p>
                  Çmimi:
                  {" "}
                  {item.price}
                  €
                </p>

                <p>
                  Sasia:
                  {" "}
                  {item.quantity}
                </p>

                <button
                  className="remove-btn"
                  onClick={() =>
                    removeProduct(index)
                  }
                >
                  Fshij
                </button>
              </div>
            </div>
          ))}

          <div className="total-box">
            Totali: {total} €
          </div>

          <div className="customer-form">
            <h2>
              Të dhënat e klientit
            </h2>

            <input
              type="text"
              name="name"
              placeholder="Emri dhe Mbiemri"
              value={customer.name}
              onChange={handleChange}
            />

            <input
              type="text"
              name="phone"
              placeholder="Telefoni"
              value={customer.phone}
              onChange={handleChange}
            />

            <input
              type="text"
              name="city"
              placeholder="Qyteti"
              value={customer.city}
              onChange={handleChange}
            />

            <input
              type="text"
              name="address"
              placeholder="Adresa"
              value={customer.address}
              onChange={handleChange}
            />

            <button
              className="order-btn"
              onClick={confirmOrder}
            >
              Konfirmo Porosinë
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;