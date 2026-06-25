import { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";

import { ordersAPI } from "../services/ordersAPI";
import { customersAPI } from "../services/customersAPI";

export default function Orders() {
  const [showModal, setShowModal] = useState(false);

  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);

  const [loading, setLoading] = useState(true);

  const [editingOrder, setEditingOrder] = useState(null);

  const [formData, setFormData] = useState({
    customer_id: "",
    status: "Pending",
    total: "",
  });

  useEffect(() => {
    fetchOrders();
    fetchCustomers();
  }, []);

  const fetchOrders = async () => {
    try {
      const data = await ordersAPI.getAll();
      setOrders(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCustomers = async () => {
    try {
      const data = await customersAPI.getAll();
      setCustomers(data);
    } catch (error) {
      console.error(error);
    }
  };

  const resetForm = () => {
    setFormData({
      customer_id: "",
      status: "Pending",
      total: "",
    });

    setEditingOrder(null);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    try {
      if (!formData.customer_id) {
        alert("Customer wajib dipilih");
        return;
      }

      const payload = {
        customer_id: Number(formData.customer_id),
        status: formData.status,
        total: Number(formData.total),
        points_earned:
          Math.floor(Number(formData.total) / 10000),
      };

      if (editingOrder) {
        await ordersAPI.update(
          editingOrder.id,
          payload
        );
      } else {
        await ordersAPI.create(payload);
      }

      await fetchOrders();

      setShowModal(false);

      resetForm();
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  const handleEdit = (order) => {
    setEditingOrder(order);

    setFormData({
      customer_id: order.customer_id,
      status: order.status,
      total: order.total,
    });

    setShowModal(true);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus order?"
    );

    if (!confirmDelete) return;

    try {
      await ordersAPI.delete(id);

      fetchOrders();
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  return (
    <div id="dashboard-container">
      <PageHeader
        title="Orders"
        breadcrumb={["Dashboard", "Orders"]}
      >
        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Add Order
        </button>
      </PageHeader>

      <div className="bg-white p-4 rounded shadow">
        {loading ? (
          <div className="text-center py-5">
            Loading Orders...
          </div>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th>ID</th>
                <th>Customer ID</th>
                <th>Status</th>
                <th>Total</th>
                <th>Points</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b">
                  <td>{o.id}</td>

                  <td>{o.customer_id}</td>

                  <td>
                    <span
                      className={`px-2 py-1 rounded text-white text-xs ${
                        o.status === "Completed"
                          ? "bg-green-500"
                          : o.status === "Cancelled"
                          ? "bg-red-500"
                          : "bg-yellow-500"
                      }`}
                    >
                      {o.status}
                    </span>
                  </td>

                  <td>
                    Rp{" "}
                    {Number(o.total).toLocaleString(
                      "id-ID"
                    )}
                  </td>

                  <td>{o.points_earned}</td>

                  <td>
                    {new Date(
                      o.order_date
                    ).toLocaleDateString("id-ID")}
                  </td>

                  <td className="space-x-2">
                    <button
                      onClick={() => handleEdit(o)}
                      className="bg-yellow-500 text-white px-2 py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(o.id)}
                      className="bg-red-500 text-white px-2 py-1 rounded"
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
            <h2 className="font-bold mb-4">
              {editingOrder
                ? "Edit Order"
                : "Add Order"}
            </h2>

            <select
              name="customer_id"
              value={formData.customer_id}
              onChange={handleChange}
              className="border p-2 w-full mb-2"
            >
              <option value="">
                Select Customer
              </option>

              {customers.map((c) => (
                <option
                  key={c.id}
                  value={c.id}
                >
                  {c.name}
                </option>
              ))}
            </select>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="border p-2 w-full mb-2"
            >
              <option value="Pending">
                Pending
              </option>

              <option value="Completed">
                Completed
              </option>

              <option value="Cancelled">
                Cancelled
              </option>
            </select>

            <input
              type="number"
              name="total"
              value={formData.total}
              onChange={handleChange}
              placeholder="Total Price"
              className="border p-2 w-full mb-4"
            />

            <div className="flex gap-2">
              <button
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
                className="bg-gray-500 text-white py-2 rounded w-1/2"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                className="bg-green-500 text-white py-2 rounded w-1/2"
              >
                {editingOrder
                  ? "Update"
                  : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}