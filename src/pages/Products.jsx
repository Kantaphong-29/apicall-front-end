import React, { useState, useEffect } from 'react';
import api from "../services/api";

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        price: "",
        stock: "",
        category: "",
    });

    // ดึงข้อมูลสินค้า
    const fetchProducts = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await api.get("/products");
            setProducts(response.data.data || []);
        } catch (err) { 
            console.error(err);
            setError("ไม่สามารถโหลดข้อมูลสินค้าได้");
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
            const productData = {
                ...formData,
                price: parseFloat(formData.price) || 0,
                stock: parseInt(formData.stock) || 0
            };

            await api.post("/products", productData);


            setFormData({
                name: "",
                price: "",
                stock: "",
                category: "",
            });

            fetchProducts(); 
            alert("เพิ่มสินค้าเรียบร้อย!");
        } catch (err) {
            console.error(err);
            alert("เกิดข้อผิดพลาดในการบันทึกสินค้า");
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
                <h1 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                    <i className="bi bi-box-seam-fill text-green-600"></i>
                    จัดการข้อมูลสินค้า
                </h1>


                <form onSubmit={handleSubmit} className="mb-8 p-6 border border-gray-200 rounded-lg bg-gray-50">
                    <h2 className="text-xl font-semibold text-gray-700 mb-4">เพิ่มสินค้าใหม่</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">ชื่อสินค้า</label>
                            <input
                                type="text" name="name" value={formData.name} onChange={handleChange}
                                placeholder="ชื่อสินค้า" required
                                className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-green-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">หมวดหมู่</label>
                            <input
                                type="text" name="category" value={formData.category} onChange={handleChange}
                                placeholder="หมวดหมู่"
                                className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-green-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">ราคา (฿)</label>
                            <input
                                type="number" name="price" value={formData.price} onChange={handleChange}
                                placeholder="0.00" required
                                className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-green-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">สต็อก</label>
                            <input
                                type="number" name="stock" value={formData.stock} onChange={handleChange}
                                placeholder="0" required
                                className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-green-500 outline-none"
                            />
                        </div>
                    </div>
                    <div className="mt-6 text-right">
                        <button type="submit" className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md transition font-medium">
                            บันทึกสินค้า
                        </button>
                    </div>
                </form>

                {loading && <p className="text-center py-4">กำลังโหลดข้อมูล...</p>}
                {error && <p className="text-red-600 text-center py-4">{error}</p>}

                {/* Table แสดงสินค้า */}
                {!loading && !error && (
                    <div className="overflow-x-auto">
                        <table className="min-w-full border-collapse border border-gray-200">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="border px-4 py-3 text-left">ชื่อสินค้า</th>
                                    <th className="border px-4 py-3 text-left">หมวดหมู่</th>
                                    <th className="border px-4 py-3 text-right">ราคา</th>
                                    <th className="border px-4 py-3 text-center">คงเหลือ</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.length > 0 ? (
                                    products.map((product) => (
                                        <tr key={product.id} className="hover:bg-gray-50 transition">
                                            <td className="border px-4 py-3 font-medium text-gray-800">{product.name}</td>
                                            <td className="border px-4 py-3 text-gray-600">{product.category || '-'}</td>
                                            <td className="border px-4 py-3 text-right font-mono">{product.price?.toLocaleString()} ฿</td>
                                            <td className="border px-4 py-3 text-center">
                                                <span className={`inline-block min-w-[3rem] px-2 py-1 rounded-full text-xs font-semibold ${product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                                    {product.stock}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="4" className="text-center py-10 text-gray-400 italic">ไม่มีข้อมูลสินค้าในระบบ</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Products;