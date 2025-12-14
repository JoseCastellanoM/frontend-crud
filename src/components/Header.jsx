import React from 'react';
import { ShoppingCart, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Header({ cartCount = 0 }) {
  const navigate = useNavigate();

  const goToNewProduct = () => {
    navigate('/nuevo-producto'); // Ajusta esta ruta según tu configuración
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-sky-900">Mi Tienda</h1>
        
        <div className="flex items-center gap-4">
          <button
            onClick={goToNewProduct}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors duration-300 shadow-md hover:shadow-lg"
          >
            <Plus size={20} />
            Nuevo Producto
          </button>

          <div className="relative cursor-pointer hover:scale-110 transition-transform">
            <ShoppingCart className="text-sky-900" size={28} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                {cartCount}
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}