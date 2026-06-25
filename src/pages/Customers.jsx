import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import PageHeader from "../components/PageHeader";
import { customersAPI } from "../services/customersAPI";

export default function Customers() {
  const [showModal, setShowModal] = useState(false);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editingCustomer, setEditingCustomer] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    loyalty: "bronze",
  });

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const data = await customersAPI.getAll();
      setCustomers(data);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      loyalty: "bronze",
    });

    setEditingCustomer(null);
  };

  const handleSave = async () => {
    try {
      if (!formData.name) {
        alert("Name wajib diisi");
        return;
      }

      if (editingCustomer) {
        await customersAPI.update(
          editingCustomer.id,
          formData
        );
      } else {
        await customersAPI.create(formData);
      }

      await fetchCustomers();

      setShowModal(false);
      resetForm();
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  const handleEdit = (customer) => {
    setEditingCustomer(customer);

    setFormData({
      name: customer.name || "",
      email: customer.email || "",
      phone: customer.phone || "",
      loyalty: customer.loyalty || "bronze",
    });

    setShowModal(true);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus customer?"
    );

    if (!confirmDelete) return;

    try {
      await customersAPI.delete(id);

      fetchCustomers();
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  return (
    <div id="dashboard-container">
      <PageHeader
        title="Customers"
        breadcrumb={["Dashboard", "Customers"]}
      >
        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add Customer
        </button>
      </PageHeader>

      <div className="bg-white p-4 rounded shadow">
        {loading ? (
          <div className="text-center py-6">
            Loading Customers...
          </div>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="p-2">ID</th>
                <th className="p-2">Name</th>
                <th className="p-2">Email</th>
                <th className="p-2">Phone</th>
                <th className="p-2">Loyalty</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>

            <tbody>
              {customers.map((c) => (
                <tr key={c.id} className="border-b">
                  <td className="p-2">{c.id}</td>

                  <td className="p-2">
                    <Link
                      to={`/customers/${c.id}`}
                      className="text-blue-500 hover:underline"
                    >
                      {c.name}
                    </Link>
                  </td>

                  <td className="p-2">{c.email}</td>

                  <td className="p-2">{c.phone}</td>

                  <td className="p-2">
                    <span
                      className={`px-2 py-1 rounded text-xs text-white ${
                        c.loyalty === "gold"
                          ? "bg-yellow-500"
                          : c.loyalty === "silver"
                          ? "bg-gray-500"
                          : "bg-orange-500"
                      }`}
                    >
                      {c.loyalty}
                    </span>
                  </td>

                  <td className="p-2 space-x-2">
                    <button
                      onClick={() => handleEdit(c)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(c.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* MODAL */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/40 flex justify-center items-center"
          onClick={() => {
            setShowModal(false);
            resetForm();
          }}
        >
          <div
            className="bg-white p-6 rounded w-96"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="font-bold text-lg mb-4">
              {editingCustomer
                ? "Edit Customer"
                : "Add Customer"}
            </h2>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name"
              className="border p-2 w-full mb-2 rounded"
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="border p-2 w-full mb-2 rounded"
            />

            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone"
              className="border p-2 w-full mb-2 rounded"
            />

            <select
              name="loyalty"
              value={formData.loyalty}
              onChange={handleChange}
              className="border p-2 w-full mb-4 rounded"
            >
              <option value="bronze">Bronze</option>
              <option value="silver">Silver</option>
              <option value="gold">Gold</option>
            </select>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
                className="w-1/2 bg-gray-500 hover:bg-gray-600 text-white py-2 rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                className="w-1/2 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded"
              >
                {editingCustomer ? "Update" : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}