import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save, Package, DollarSign, FileText, Layers, Hash } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { createProduct, updateProduct, getProductById } from '../api/products';

export default function ProductForm() {
  const navigate = useNavigate();
  const { id } = useParams(); // Para edición
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    nombre: '',
    precio: '',
    descripcion: '',
    cantidad_en_stock: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Cargar datos si es edición
  useEffect(() => {
    if (isEdit) {
      loadProductData();
    }
  }, [id]);

  const loadProductData = async () => {
    try {
      const response = await getProductById(id);
      setFormData(response.data);
    } catch (error) {
      console.error('Error al cargar producto:', error);
      alert('Error al cargar el producto');

      //mejorar esto con install react-hot-toast
      navigate('/'); // Volver a la lista si hay error
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es obligatorio';
    }

    if (!formData.precio || parseFloat(formData.precio) <= 0) {
      newErrors.precio = 'El precio debe ser mayor a 0';
    }

    if (!formData.descripcion.trim()) {
      newErrors.descripcion = 'La descripción es obligatoria';
    }

    if (!formData.cantidad_en_stock || parseInt(formData.cantidad_en_stock) < 0) {
      newErrors.cantidad_en_stock = 'El stock no puede ser negativo';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setLoading(true);

    try {
      const productData = {
        nombre: formData.nombre.trim(),
        precio: parseFloat(formData.precio),
        descripcion: formData.descripcion.trim(),
        cantidad_en_stock: parseInt(formData.cantidad_en_stock),
        categoria: formData.categoria
      };

      if (isEdit) {
        await updateProduct(id, productData);
      } else {
        await createProduct(productData);
      }

      alert(`Producto ${isEdit ? 'actualizado' : 'creado'} correctamente`);
      navigate('/'); // Volver a la lista
      
    } catch (error) {
      console.error('Error al guardar producto:', error);
      alert('Error al guardar el producto');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/');
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-100 py-8">
      <div className="max-w-3xl mx-auto px-4">
        {/* Botón volver */}
        <button
          onClick={handleCancel}
          className="mb-6 flex items-center gap-2 text-sky-900 hover:text-sky-700 font-semibold transition-colors"
        >
          <ArrowLeft size={20} />
          Volver a productos
        </button>

        {/* Card del formulario */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header del formulario */}
          <div className="bg-gradient-to-r from-sky-600 to-blue-700 px-8 py-6">
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <Package size={32} />
              {isEdit ? 'Editar Producto' : 'Nuevo Producto'}
            </h1>
            <p className="text-sky-100 mt-2">
              {isEdit ? 'Actualiza la información del producto' : 'Completa los datos del nuevo producto'}
            </p>
          </div>

          {/* Formulario */}
          <div className="p-8">
            <div className="space-y-6">
              {/* Nombre del producto */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2 flex items-center gap-2">
                  <Package size={18} className="text-sky-600" />
                  Nombre del Producto *
                </label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border ${errors.nombre ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all`}
                  placeholder="Ej: Laptop HP Pavilion 15"
                />
                {errors.nombre && (
                  <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                    <span>⚠️</span> {errors.nombre}
                  </p>
                )}
              </div>

              {/* Precio y Stock en fila */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Precio */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 flex items-center gap-2">
                    <DollarSign size={18} className="text-sky-600" />
                    Precio *
                  </label>
                  <input
                    type="number"
                    name="precio"
                    step="0.01"
                    value={formData.precio}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border ${errors.precio ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all`}
                    placeholder="0.00"
                  />
                  {errors.precio && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <span>⚠️</span> {errors.precio}
                    </p>
                  )}
                </div>

                {/* Cantidad en stock */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 flex items-center gap-2">
                    <Hash size={18} className="text-sky-600" />
                    Cantidad en Stock *
                  </label>
                  <input
                    type="number"
                    name="cantidad_en_stock"
                    value={formData.cantidad_en_stock}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border ${errors.cantidad_en_stock ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all`}
                    placeholder="0"
                  />
                  {errors.cantidad_en_stock && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <span>⚠️</span> {errors.cantidad_en_stock}
                    </p>
                  )}
                </div>
              </div>

              {/* Descripción */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2 flex items-center gap-2">
                  <FileText size={18} className="text-sky-600" />
                  Descripción *
                </label>
                <textarea
                  name="descripcion"
                  value={formData.descripcion}
                  onChange={handleChange}
                  rows="4"
                  className={`w-full px-4 py-3 border ${errors.descripcion ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all resize-none`}
                  placeholder="Describe las características principales del producto..."
                />
                {errors.descripcion && (
                  <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                    <span>⚠️</span> {errors.descripcion}
                  </p>
                )}
                <p className="text-gray-500 text-sm mt-1">
                  {formData.descripcion.length} caracteres
                </p>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="flex gap-4 mt-8 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={handleCancel}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={loading}
                className={`flex-1 px-6 py-3 rounded-lg font-semibold text-white flex items-center justify-center gap-2 transition-all ${
                  loading
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-700 hover:to-blue-800 shadow-lg hover:shadow-xl'
                }`}
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Guardando...
                  </>
                ) : (
                  <>
                    <Save size={20} />
                    {isEdit ? 'Actualizar Producto' : 'Crear Producto'}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Información adicional */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-blue-800 text-sm">
            <strong>💡 Tip:</strong> Asegúrate de completar todos los campos marcados con (*) para crear el producto correctamente.
          </p>
        </div>
      </div>
    </div>
  );
}
