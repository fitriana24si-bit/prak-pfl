import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import PageHeader from "../components/PageHeader";
import { productsAPI } from "../services/productsAPI";

export default function Products() {
  const [showModal, setShowModal] = useState(false);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    code: "",
    category: "",
    brand: "",
    price: "",
    stock: "",
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await productsAPI.getAll();
      setProducts(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setForm({
      title: "",
      code: "",
      category: "",
      brand: "",
      price: "",
      stock: "",
    });

    setEditingId(null);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    try {
      if (
        !form.title ||
        !form.code ||
        !form.category
      ) {
        alert("Lengkapi data terlebih dahulu");
        return;
      }

      if (editingId) {
        await productsAPI.update(editingId, form);
      } else {
        await productsAPI.create(form);
      }

      await fetchProducts();

      resetForm();

      setShowModal(false);

    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  const handleEdit = (product) => {
    setEditingId(product.id);

    setForm({
      title: product.title,
      code: product.code,
      category: product.category,
      brand: product.brand,
      price: product.price,
      stock: product.stock,
    });

    setShowModal(true);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus produk?"
    );

    if (!confirmDelete) return;

    try {
      await productsAPI.delete(id);

      fetchProducts();

    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  return (
    <div id="dashboard-container">
      <PageHeader
        title="Products"
        breadcrumb={["Dashboard", "Products"]}
      >
        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="bg-purple-500 text-white px-4 py-2 rounded"
        >
          Add Product
        </button>
      </PageHeader>

      <div className="bg-white p-4 rounded shadow">
        {loading ? (
          <div className="text-center py-6">
            Loading Products...
          </div>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th>ID</th>
                <th>Title</th>
                <th>Code</th>
                <th>Category</th>
                <th>Brand</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {products.map((item) => (
                <tr key={item.id} className="border-b">
                  <td>{item.id}</td>

                  <td>
                    <Link
                      to={`/products/${item.id}`}
                      className="text-purple-500 hover:underline"
                    >
                      {item.title}
                    </Link>
                  </td>

                  <td>{item.code}</td>
                  <td>{item.category}</td>
                  <td>{item.brand}</td>
                  <td>Rp {item.price}</td>
                  <td>{item.stock}</td>

                  <td>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="bg-yellow-500 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          handleDelete(item.id)
                        }
                        className="bg-red-500 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded w-96">

            <h2 className="font-bold mb-4">
              {editingId
                ? "Edit Product"
                : "Add Product"}
            </h2>

            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Product Name"
              className="border p-2 w-full mb-2"
            />

            <input
              name="code"
              value={form.code}
              onChange={handleChange}
              placeholder="Code"
              className="border p-2 w-full mb-2"
            />

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="border p-2 w-full mb-2"
            >
              <option value="">
                Select Category
              </option>

              <option value="beauty">
                Beauty
              </option>

              <option value="skincare">
                Skincare
              </option>

              <option value="haircare">
                Haircare
              </option>

              <option value="bodycare">
                Bodycare
              </option>

              <option value="fragrance">
                Fragrance
              </option>
            </select>

            <input
              name="brand"
              value={form.brand}
              onChange={handleChange}
              placeholder="Brand"
              className="border p-2 w-full mb-2"
            />

            <input
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="Price"
              className="border p-2 w-full mb-2"
            />

            <input
              name="stock"
              value={form.stock}
              onChange={handleChange}
              placeholder="Stock"
              className="border p-2 w-full mb-4"
            />

            <div className="flex gap-2">
              <button
                onClick={handleSave}
                className="bg-purple-500 text-white px-4 py-2 rounded w-full"
              >
                {editingId
                  ? "Update Product"
                  : "Save Product"}
              </button>

              <button
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
                className="bg-gray-500 text-white px-4 py-2 rounded w-full"
              >
                Cancel
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}