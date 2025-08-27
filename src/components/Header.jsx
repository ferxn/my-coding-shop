import { useState } from "react";
import { HiSearch, HiShoppingCart, HiX, HiMenu } from "react-icons/hi";

export default function CompleteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(3);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const menuItems = ['หน้าหลัก', 'บริการ', 'ผลงาน', 'แพ็กเกจ', 'ติดต่อ'];

  return (
    <header className="w-full relative">
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 shadow-lg container mx-auto px-4 py-4 flex items-center justify-between rounded-lg backdrop-blur-sm">

        {/* Logo */}
        <div className="flex items-center space-x-3">
          <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
            <div className="text-2xl">🚀</div>
          </div>
          <div className="text-white">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 animate-gradient-slide">
              ร้าน Coding
            </h1>
            <p className="text-white/90 text-sm md:text-base font-medium">
              รับทำเว็บไซต์ และโปรแกรมตามสั่ง
            </p>
          </div>
        </div>

        {/* Menu Desktop */}
        <nav className="hidden lg:flex items-center space-x-8">
          {menuItems.map((item, idx) => (
            <a
              key={idx}
              href="#"
              className="relative text-white/90 font-medium text-lg transition-all duration-300 group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* Search + Cart Desktop */}
        <div className="hidden md:flex items-center space-x-4">
          <div className="relative">
            <input
              type="text"
              placeholder="ค้นหาบริการ..."
              className="bg-white/10 backdrop-blur-sm text-white placeholder-white/70 px-4 py-2 pl-10 rounded-full border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/30 w-64 transition-all"
            />
            <HiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/70" size={18} />
          </div>
          <div className="relative">
            <button
              className="cart-btn relative flex items-center justify-center p-3 rounded-full transition-all duration-300 hover:scale-110 hover:bg-white/20"
              onClick={() => setIsCartOpen(!isCartOpen)}
            >
              <HiShoppingCart className="text-white" size={20} />
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </button>
            {/* Cart Dropdown */}
            <div className={`cart-dropdown ${isCartOpen ? 'open' : ''}`}>
              <div className="item">สินค้า 1</div>
              <div className="item">สินค้า 2</div>
              <div className="item">สินค้า 3</div>
            </div>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
        >
          {isMenuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
        <nav className="container mx-auto px-4 py-4 flex flex-col gap-2">
          {menuItems.map((item, idx) => (
            <a
              key={idx}
              href="#"
              className="block text-white/90 hover:text-white hover:bg-white/10 py-3 px-4 rounded-lg font-medium transition-all"
              onClick={() => setIsMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          {/* Mobile Search */}
          <div className="relative mt-2">
            <input
              type="text"
              placeholder="ค้นหาบริการ..."
              className="w-full bg-white/10 backdrop-blur-sm text-white placeholder-white/70 px-4 py-3 pl-10 rounded-full border border-white/20 transition-all"
            />
            <HiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/70" size={18} />
          </div>
        </nav>
      </div>
    </header>
  );
}
