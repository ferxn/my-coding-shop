// src/pages/AdminPage.jsx
import { useState, useEffect } from "react";
import { supabase } from "../supabase";

function AdminPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [password, setPassword] = useState("");
  const [isAuthorized, setIsAuthorized] = useState(false);

  const ADMIN_PASSWORD = "1234"; // เปลี่ยนเป็นรหัสที่มึงอยากใช้

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthorized(true);
    } else {
      alert("รหัสไม่ถูกต้อง!");
    }
  };

  useEffect(() => {
    if (!isAuthorized) return;

    const fetchBookings = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("bookings")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) console.error("Error fetching bookings:", error);
      else setBookings(data);

      setLoading(false);
    };

    fetchBookings();
  }, [isAuthorized]);

  if (!isAuthorized) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">🔒 Admin Login</h1>
        <form onSubmit={handleLogin}>
          <input
            type="password"
            placeholder="รหัส Admin"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border p-2 rounded w-full mb-4"
          />
          <button className="bg-blue-500 text-white p-2 rounded w-full">
            เข้าสู่ระบบ
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">📋 Admin - รายการจอง</h1>

      {loading ? (
        <p>กำลังโหลด...</p>
      ) : bookings.length === 0 ? (
        <p>ยังไม่มีการจองเข้ามา</p>
      ) : (
        <table className="w-full border border-gray-300 rounded">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">ID</th>
              <th className="border px-4 py-2">Email</th>
              <th className="border px-4 py-2">บริการ</th>
              <th className="border px-4 py-2">เวลาที่จอง</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{b.id}</td>
                <td className="border px-4 py-2">{b.email}</td>
                <td className="border px-4 py-2">{b.service}</td>
                <td className="border px-4 py-2">
                  {new Date(b.created_at).toLocaleString("th-TH")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminPage;
