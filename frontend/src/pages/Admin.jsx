import { useState, useEffect } from "react";
import axios from "axios";
import "./Admin.css";

function Admin() {
  const [loggedIn, setLoggedIn] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    if (loggedIn) {
      fetchProducts();
    }
  }, [loggedIn]);

  const login = () => {
    if (
      email === "admin@farmaci.com" &&
      password === "123456"
    ) {
      setLoggedIn(true);
    } else {
      alert("Email ose password gabim!");
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/medicines"
      );

      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const clearForm = () => {
    setName("");
    setPrice("");
    setQuantity("");
    setCategory("");
    setDescription("");
    setImage("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const productData = {
        name,
        price,
        quantity,
        category,
        description,
        image,
      };

      if (editingId) {
        await axios.put(
          `http://localhost:5000/api/medicines/${editingId}`,
          productData
        );

        alert("Produkti u përditësua!");
      } else {
        await axios.post(
          "http://localhost:5000/api/medicines",
          productData
        );

        alert("Produkti u shtua!");
      }

      fetchProducts();
      clearForm();
    } catch (err) {
      console.log(err);
      alert("Gabim gjatë ruajtjes!");
    }
  };

  const editProduct = (product) => {
    setEditingId(product._id);

    setName(product.name || "");
    setPrice(product.price || "");
    setQuantity(product.quantity || "");
    setCategory(product.category || "");
    setDescription(product.description || "");
    setImage(product.image || "");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Dëshiron ta fshish produktin?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/medicines/${id}`
      );

      fetchProducts();

      alert("Produkti u fshi!");
    } catch (err) {
      console.log(err);
    }
  };

  if (!loggedIn) {
    return (
      <div className="login-page">
        <div className="login-card">
          <h1>🔐 Admin Login</h1>

          <p>Hyr në panelin e administrimit</p>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <button onClick={login}>
            Hyr në Panel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <div className="admin-card">
        <h1>💊 Admin Panel</h1>

        <form
          className="admin-form"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            placeholder="Emri i produktit"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            required
          />

          <input
            type="number"
            placeholder="Çmimi"
            value={price}
            onChange={(e) =>
              setPrice(e.target.value)
            }
            required
          />

          <input
            type="number"
            placeholder="Sasia"
            value={quantity}
            onChange={(e) =>
              setQuantity(e.target.value)
            }
            required
          />

          <input
            type="text"
            placeholder="Kategoria (Medikamente, Vitamina...)"
            value={category}
            onChange={(e) =>
              setCategory(e.target.value)
            }
            required
          />

          <textarea
            placeholder="Përshkrimi"
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            rows="4"
          />

          <input
            type="text"
            placeholder="Linku i fotos"
            value={image}
            onChange={(e) =>
              setImage(e.target.value)
            }
          />

          <button
            className="add-btn"
            type="submit"
          >
            {editingId
              ? "Ruaj Ndryshimet"
              : "Shto Produkt"}
          </button>
        </form>

        <h2>📦 Lista e Produkteve</h2>

        <table className="products-table">
          <thead>
            <tr>
              <th>Foto</th>
              <th>Emri</th>
              <th>Çmimi</th>
              <th>Sasia</th>
              <th>Kategoria</th>
              <th>Veprime</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product._id}>
                <td>
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{
                      width: "70px",
                      height: "70px",
                      objectFit: "cover",
                      borderRadius: "8px",
                    }}
                  />
                </td>

                <td>{product.name}</td>

                <td>{product.price} €</td>

                <td>{product.quantity}</td>

                <td>
                  {product.category}
                </td>

                <td>
                  <button
                    className="edit-btn"
                    onClick={() =>
                      editProduct(product)
                    }
                  >
                    ✏️ Edito
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteProduct(
                        product._id
                      )
                    }
                  >
                    🗑️ Fshij
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Admin;