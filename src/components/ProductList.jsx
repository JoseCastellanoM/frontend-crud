import React, { useState, useEffect } from 'react';
import { ShoppingCart, Search, Filter, Star, Edit2, Trash2, X, Save } from 'lucide-react';
import { getProducts } from '../api/products';
import Header from './Header';
import { deleteProduct } from '../api/products';
import { useNavigate } from 'react-router-dom';

// Importa tus funciones de API aquí
// import { getProducts, updateProduct, deleteProduct } from './api/products';


export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [cart, setCart] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await getProducts();
      // setProducts(response.data);
      
      /* Datos de ejemplo mientras se conecta la API
      const response = {
        data: [
          { id: 1, nombre: "Laptop HP", precio: 899.99, descripcion: "Potente laptop para trabajo y gaming", cantidad_en_stock: 15, categoria: "Electrónica", rating: 4.5 },
          { id: 2, nombre: "Mouse Logitech", precio: 29.99, descripcion: "Mouse inalámbrico ergonómico", cantidad_en_stock: 50, categoria: "Accesorios", rating: 4.2 },
          { id: 3, nombre: "Teclado Mecánico", precio: 79.99, descripcion: "Teclado RGB con switches azules", cantidad_en_stock: 30, categoria: "Accesorios", rating: 4.7 },
          { id: 4, nombre: "Monitor 27\"", precio: 299.99, descripcion: "Monitor Full HD con tecnología IPS", cantidad_en_stock: 8, categoria: "Electrónica", rating: 4.4 },
          { id: 5, nombre: "Auriculares Sony", precio: 149.99, descripcion: "Auriculares con cancelación de ruido", cantidad_en_stock: 0, categoria: "Audio", rating: 4.8 },
          { id: 6, nombre: "Webcam HD", precio: 59.99, descripcion: "Webcam 1080p para videoconferencias", cantidad_en_stock: 22, categoria: "Accesorios", rating: 4.0 }
        ]
      };*/
      setProducts(response.data);
    } catch (error) {
      console.error('Error al cargar productos:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleNewProduct = () => {
    // navigate('/products/new');
    alert('Redirigiendo a formulario de nuevo producto...');
    console.log('Navegar a /products/new o /product-form');
  };

  const categories = ["Todas", ...new Set(products.map(p => p.categoria))];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.nombre.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "Todas" || product.categoria === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const deleteProductHandler = async (productId) => {
    if (window.confirm('¿Estás seguro de eliminar este producto?')) {
      try {
        await deleteProduct(productId);
        setProducts(products.filter(p => p.id !== productId));
        alert('Producto eliminado correctamente');
      } catch (error) {
        console.error('Error al eliminar producto:', error);
        alert('Error al eliminar el producto');
      }
    }
  };

  /*const startEditing = (product) => {
    setEditingProduct(product.id);
    setEditForm({ ...product });
  }; */

  const cancelEditing = () => {
    setEditingProduct(null);
    setEditForm({});
  };

  const saveProduct = async () => {
    try {
      // await updateProduct(editForm.id, editForm);
      setProducts(products.map(p => p.id === editForm.id ? editForm : p));
      alert('Producto actualizado correctamente');
      setEditingProduct(null);
      setEditForm({});
    } catch (error) {
      console.error('Error al actualizar producto:', error);
      alert('Error al actualizar el producto');
    }
  };

  const handleEditChange = (field, value) => {
    setEditForm({ ...editForm, [field]: value });
  };

  const renderStars = (rating) => {
    const Star = ({ filled }) => (
      <svg className={`w-4 h-4 ${filled ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} viewBox="0 0 24 24">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" strokeWidth="2" fill={filled ? 'currentColor' : 'none'} />
      </svg>
    );
    
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} filled={i < Math.floor(rating)} />
    ));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-sky-900 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600">Cargando productos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-100">
      {/* Header separado */}
      <Header cartCount={cart.length} onNewProduct={handleNewProduct} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-sky-900 mb-2">Productos Disponibles</h2>
          <p className="text-gray-600">Encuentra los mejores productos al mejor precio</p>
        </div>

        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Buscar productos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
            />
          </div>
          
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-white cursor-pointer"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
              <div className="h-48 bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center">
                <span className="text-white text-6xl font-bold opacity-30">
                  {product.nombre.charAt(0)}
                </span>
              </div>

              <div className="p-6">
                {editingProduct === product.id ? (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={editForm.nombre}
                      onChange={(e) => handleEditChange('nombre', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500"
                      placeholder="Nombre"
                    />
                    <input
                      type="number"
                      step="0.01"
                      value={editForm.precio}
                      onChange={(e) => handleEditChange('precio', parseFloat(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500"
                      placeholder="Precio"
                    />
                    <textarea
                      value={editForm.descripcion}
                      onChange={(e) => handleEditChange('descripcion', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500"
                      placeholder="Descripción"
                      rows="2"
                    />
                    <input
                      type="number"
                      value={editForm.cantidad_en_stock}
                      onChange={(e) => handleEditChange('cantidad_en_stock', parseInt(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500"
                      placeholder="Stock"
                    />
                    
                    <div className="flex gap-2 mt-4">
                      <button onClick={saveProduct} className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold">
                        Guardar
                      </button>
                      <button onClick={cancelEditing} className="flex-1 bg-gray-400 hover:bg-gray-500 text-white py-2 rounded-lg font-semibold">
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <span className="inline-block px-3 py-1 text-xs font-semibold text-sky-700 bg-sky-100 rounded-full mb-2">
                      {product.categoria}
                    </span>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{product.nombre}</h3>
                    {product.rating && (
                      <div className="flex items-center gap-1 mb-3">
                        {renderStars(product.rating)}
                        <span className="text-sm text-gray-600 ml-1">({product.rating})</span>
                      </div>
                    )}
                    <p className="text-gray-600 text-sm mb-4">{product.descripcion}</p>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-3xl font-bold text-sky-900">${product.precio}</span>
                      <p className={`text-sm font-semibold ${product.cantidad_en_stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {product.cantidad_en_stock > 0 ? `${product.cantidad_en_stock} disponibles` : 'Agotado'}
                      </p>
                    </div>
                    <div className="space-y-2">
                      <button
                        onClick={() => addToCart(product)}
                        disabled={product.cantidad_en_stock === 0}
                        className={`w-full py-3 rounded-lg font-semibold ${product.cantidad_en_stock > 0 ? 'bg-teal-500 hover:bg-teal-700 text-white' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                      >
                        {product.cantidad_en_stock > 0 ? 'Agregar al carrito' : 'Sin stock'}
                      </button>
                      <div className="flex gap-2">
                        {/* Botones de editar y eliminar */}
                        {/*pero ya no se edita aquí sino en otra página :   ...  button onClick={() => startEditing(product)} className ...*/  }
                        <button onClick={() => navigate(`/nuevo-producto/${product.id}`)} className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-semibold">
                          Editar
                        </button>
                        <button onClick={() => deleteProductHandler(product.id)} className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-semibold">
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && !loading && (
          <div className="text-center py-16">
            <p className="text-2xl text-gray-500">No se encontraron productos</p>
          </div>
        )}
      </div>

      {cart.length > 0 && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg animate-bounce">
          ¡Producto agregado! ({cart.length} items)
        </div>
      )}
    </div>
  );
}