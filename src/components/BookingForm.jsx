import { useState } from "react";
import { supabase } from "../supabase"; // อย่าลืม import client

function BookingForm() {
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // insert ข้อมูลเข้า supabase
    const { error } = await supabase.from("bookings").insert([
      {
        email: email,
        service: service,
      },
    ]);

    if (error) {
      console.error(error);
      alert("❌ เกิด error ตอนจอง");
    } else {
      alert(`✅ จองแล้ว! Email: ${email}, บริการ: ${service}`);
      setEmail("");
      setService("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded mb-4 bg-white shadow">
      <input
        type="email"
        placeholder="โปรดใส่ EMAIL ของคุณ"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="border p-2 m-2 w-full rounded"
      />
      <select
        value={service}
        onChange={(e) => setService(e.target.value)}
        required
        className="border p-2 m-2 w-full rounded"
      >
        <option value="">เลือกบริการ</option>
        <option value="frontend">Frontend Dev</option>
        <option value="backend">Backend Dev</option>
        <option value="fullstack">Fullstack</option>
        <option value="cybersecurity">Cybersecurity</option>
        <option value="arduino project">Arduino Project</option>
        <option value="iot project">IoT Project</option>
        <option value="robotics project">Robotics Project</option>
      </select>
      <button
        type="submit"
        className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold p-2 rounded w-full transition-all"
      >
        🚀 จองเลย
      </button>
    </form>
  );
}

export default BookingForm;
