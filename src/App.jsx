import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Header from "./components/Header";
import BookingForm from "./components/BookingForm";
import Footer from "./components/Footer";
import AdminPage from "./pages/AdminPage";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <div style={{ padding: "1rem" }}>
        {/* ลิงก์ไปหน้า Admin */}
        <Link
          to="/admin"
          className="inline-block mb-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          เข้า Admin Page
        </Link>

        <Routes>
          <Route
            path="/"
            element={<BookingForm />}
          />
          <Route
            path="/admin"
            element={<AdminPage />}
          />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
