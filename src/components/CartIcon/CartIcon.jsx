import { useState } from "react";

export default function CartIcon() {
  const [open, setOpen] = useState(false);

  // خریدهای نمونه (می‌تونی بعدا از state یا Redux بیاری)
  const cartItems = [
    { id: 1, name: "محصول ۱", price: "100 ت" },
    { id: 2, name: "محصول ۲", price: "200 ت" },
  ];

  return (
    <div className="fixed top-5 left-5 z-50">
      {/* آیکون سبد */}
      <div className="cursor-pointer relative" onClick={() => setOpen(!open)}>
        <img src="src/images/bag.png" alt="cart" className="w-6 h-6" />
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
          {cartItems.length}
        </span>
      </div>

      {/* پنل خرید */}
      {open && (
        <div className="absolute left-0 mt-2 w-64 bg-white shadow-lg rounded-lg p-4">
          <h3 className="font-bold mb-2">سبد خرید</h3>

          {cartItems.length > 0 ? (
            <ul className="space-y-2">
              {cartItems.map((item) => (
                <li key={item.id} className="flex justify-between text-sm">
                  <span>{item.name}</span>
                  <span>{item.price}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500 text-sm">سبد خرید خالی است</p>
          )}

          <button className="mt-3 w-full bg-blue-600 text-white py-1 rounded hover:bg-blue-700">
            ادامه خرید
          </button>
        </div>
      )}
    </div>
  );
}
