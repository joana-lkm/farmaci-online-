import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/medicines"
      );

      setMedicines(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addToCart = (product) => {
    const cart =
      JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );

    alert("Produkti u shtua në shportë!");
  };

  const filteredProducts = medicines.filter(
    (item) =>
      item.name
        ?.toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div>
      <nav className="navbar">
        <h2>💊 Farmaci Online</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/cart">🛒 Shporta</Link>
          <Link to="/admin">Admin</Link>
        </div>
      </nav>

      <section className="hero">
        <div className="overlay">
          <h1>Çfarë po kërkoni sot?</h1>

          <p>Farmacia juaj online</p>

          <input
            type="text"
            placeholder="Kërko produkte..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>
      </section>

      <h2 className="section-title">
        Produktet
      </h2>

      <div className="cards">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(
            (medicine) => (
              <div
                className="card"
                key={medicine._id}
              >
                <img
                  src={medicine.image}
                  alt={medicine.name}
                />

                <div className="card-body">
                  <h3>{medicine.name}</h3>

                  <p>
                    {medicine.description}
                  </p>

                  <h4>
                    {medicine.price} €
                  </h4>

                  <p className="category">
                    {medicine.category}
                  </p>

                  <button
                    className="buy-btn"
                    onClick={() =>
                      addToCart(medicine)
                    }
                  >
                    Shto në Shportë
                  </button>
                </div>
              </div>
            )
          )
        ) : (
          <h3 className="empty">
            Nuk ka produkte
          </h3>
        )}
      </div>
    </div>
  );
}

export default Home;