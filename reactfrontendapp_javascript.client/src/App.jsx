import React, { useEffect, useState } from "react";
import { getProducts, addProduct, updateProduct, deleteProduct } from "./services/ProductService";

function App() {

    const [products, setProducts] = useState([]);
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [editId, setEditId] = useState(null);

    const loadProducts = () => {
        getProducts()
            .then(res => setProducts(res.data))
            .catch(err => console.error(err));
    };

    useEffect(() => {
        loadProducts();
    }, []);

    const handleSubmit = () => {

        const product = {
            name: name,
            price: parseFloat(price)
        };

        if (editId) {
            updateProduct(editId, product).then(() => {
                loadProducts();
                resetForm();
            });
        } else {
            addProduct(product).then(() => {
                loadProducts();
                resetForm();
            });
        }
    };

    const handleEdit = (p) => {
        setEditId(p.id);
        setName(p.name);
        setPrice(p.price);
    };

    const handleDelete = (id) => {
        deleteProduct(id).then(() => loadProducts());
    };

    const resetForm = () => {
        setEditId(null);
        setName("");
        setPrice("");
    };

    return (
        <div style={{ padding: "20px" }}>

            <h2>Product CRUD</h2>

            <input
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
            />

            <button onClick={handleSubmit}>
                {editId ? "Update" : "Add"}
            </button>

            <hr />

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {products.map(p => (
                        <tr key={p.id}>
                            <td>{p.name}</td>
                            <td>{p.price}</td>
                            <td>
                                <button onClick={() => handleEdit(p)}>Edit</button>
                                <button onClick={() => handleDelete(p.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>

            </table>

        </div>
    );
}

export default App;