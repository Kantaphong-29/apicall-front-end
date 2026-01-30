import { useState, useEffect } from "react";
import api from "../services/api";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    customerName: "", 
    email: "",
    phone: "",
  });

  const fetchOrders = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get("/orders");
      setOrders(response.data.data || []); 
    } catch (err) {
      console.error(err);
      setError("ไม่สามารถโหลดข้อมูลได้");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/orders", {
        ...formData,
        totalAmount: 0 
      });

      setFormData({ customerName: "", email: "", phone: "" });
      fetchOrders(); 
      alert("บันทึกข้อมูลเรียบร้อย!");
    } catch (err) {
      console.error(err);
      alert("เกิดข้อผิดพลาดในการบันทึก");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <i className="bi bi-cart-fill text-orange-600"></i>
          จัดการคำสั่งซื้อ
        </h1>

        {/* ฟอร์มกรอกข้อมูล */}
        <form onSubmit={handleSubmit} className="mb-8 p-6 border border-gray-200 rounded-lg bg-gray-50">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">เพิ่มคำสั่งซื้อ</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">ชื่อลูกค้า</label>
              <input
                type="text"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                placeholder="ชื่อ-นามสกุล"
                required
                className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-orange-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">อีเมล</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="email@gstring"
                required
                className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-orange-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">เบอร์โทร</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="0xx-xxxxxxx"
                className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-orange-500 outline-none"
              />
            </div>
          </div>
          <div className="mt-6 text-right">
            <button type="submit" className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-md transition">
              บันทึกข้อมูล
            </button>
          </div>
        </form>


        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse border border-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="border px-4 py-2 text-left bg-gray-50">เลขที่สั่งซื้อ</th>
                <th className="border px-4 py-2 text-left bg-gray-50">ชื่อลูกค้า</th>
                <th className="border px-4 py-2 text-left bg-gray-50">อีเมล</th>
                <th className="border px-4 py-2 text-left bg-gray-50">เบอร์โทร</th>
              </tr>
            </thead>
            <tbody>
              {orders.length > 0 ? (
                orders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition">
                    <td className="border px-4 py-2 font-mono text-sm text-blue-600">{order.orderNumber}</td>
                    <td className="border px-4 py-2 font-medium">{order.customerName}</td>
                    <td className="border px-4 py-2">{order.email}</td>
                    <td className="border px-4 py-2">{order.phone || '-'}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center py-10 text-gray-400">ไม่พบข้อมูลคำสั่งซื้อในระบบ</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Orders;