import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  X,
  Save,
  Star
} from 'lucide-react';
import type { Product } from '@/types';
import db from '@/store/db';

interface ProductFormData {
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  price: number;
  originalPrice?: number;
  category: string;
  categoryAr: string;
  artisanName: string;
  quantity: number;
  featured: boolean;
  images: string[];
}

const initialFormData: ProductFormData = {
  name: '',
  nameAr: '',
  description: '',
  descriptionAr: '',
  price: 0,
  originalPrice: undefined,
  category: '',
  categoryAr: '',
  artisanName: '',
  quantity: 1,
  featured: false,
  images: ['']
};

const ManageProducts: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState<ProductFormData>(initialFormData);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);

  const categories = [
    { name: 'Pottery', nameAr: 'فخاريات' },
    { name: 'Textiles', nameAr: 'منسوجات' },
    { name: 'Jewelry', nameAr: 'مجوهرات' },
    { name: 'Woodwork', nameAr: 'نجارة' },
    { name: 'Metalwork', nameAr: 'حدادة' },
    { name: 'Calligraphy', nameAr: 'خط عربي' },
  ];

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    let filtered = [...products];
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(p => 
        p.nameAr.toLowerCase().includes(query) ||
        p.artisanName.toLowerCase().includes(query) ||
        p.categoryAr.includes(query)
      );
    }
    setFilteredProducts(filtered);
  }, [products, searchQuery]);

  const loadProducts = async () => {
    const allProducts = await db.products.getAll();
    setProducts(allProducts);
    setFilteredProducts(allProducts);
    setIsLoading(false);
  };

  const handleAdd = () => {
    setEditingProduct(null);
    setFormData(initialFormData);
    setShowModal(true);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      nameAr: product.nameAr,
      description: product.description,
      descriptionAr: product.descriptionAr,
      price: product.price,
      originalPrice: product.originalPrice,
      category: product.category,
      categoryAr: product.categoryAr,
      artisanName: product.artisanName,
      quantity: product.quantity,
      featured: product.featured,
      images: [...product.images]
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    await db.products.remove(id);
    setShowDeleteConfirm(null);
    loadProducts();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const productData: Product = {
      id: editingProduct?.id || `prod_${Date.now()}`,
      ...formData,
      artisanId: editingProduct?.artisanId || `art_${Date.now()}`,
      rating: editingProduct?.rating || 0,
      reviews: editingProduct?.reviews || 0,
      inStock: formData.quantity > 0,
      createdAt: editingProduct?.createdAt || new Date().toISOString(),
      tags: editingProduct?.tags || []
    };

    await db.products.set(productData);
    setShowModal(false);
    loadProducts();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? Number(value) : value
    }));
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const category = categories.find(c => c.name === e.target.value);
    if (category) {
      setFormData(prev => ({
        ...prev,
        category: category.name,
        categoryAr: category.nameAr
      }));
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-[#1F2937]">إدارة المنتجات</h2>
          <p className="text-gray-500 mt-1">إضافة وتعديل وحذف المنتجات</p>
        </div>
        <button
          onClick={handleAdd}
          className="nash-btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          إضافة منتج
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="ابحث عن منتج..."
          className="nash-input pr-10 w-full md:w-96"
        />
      </div>

      {/* Products Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="nash-card overflow-hidden animate-pulse">
              <div className="aspect-video bg-gray-200" />
              <div className="p-4 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-4 bg-gray-200 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-[#1F2937] mb-2">لا توجد منتجات</h3>
          <p className="text-gray-500">جرب تغيير معايير البحث أو أضف منتجاً جديداً</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              layout
              className="nash-card overflow-hidden"
            >
              <div className="relative aspect-video">
                <img
                  src={product.images[0]}
                  alt={product.nameAr}
                  className="w-full h-full object-cover"
                />
                {product.featured && (
                  <span className="absolute top-3 left-3 px-2 py-1 bg-[#8B5A2B] text-white text-xs font-bold rounded">
                    مميز
                  </span>
                )}
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <span className="text-xs text-[#8B5A2B]">{product.categoryAr}</span>
                    <h3 className="font-semibold text-[#1F2937]">{product.nameAr}</h3>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm">{product.rating}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-500 mb-3">{product.artisanName}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-[#8B5A2B]">{product.price} ر.س</span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-400 line-through">{product.originalPrice} ر.س</span>
                    )}
                  </div>
                  <span className={`text-xs px-2 py-1 rounded ${
                    product.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {product.inStock ? 'متوفر' : 'نفذت الكمية'}
                  </span>
                </div>
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => handleEdit(product)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#E9DACB] text-[#8B5A2B] rounded-lg hover:bg-[#D4C4B0] transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                    تعديل
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(product.id)}
                    className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-auto"
            >
              <div className="p-6 border-b border-[#E9DACB] flex items-center justify-between">
                <h3 className="text-xl font-bold text-[#1F2937]">
                  {editingProduct ? 'تعديل منتج' : 'إضافة منتج جديد'}
                </h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 hover:bg-[#E9DACB] rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#1F2937] mb-2">الاسم بالعربية</label>
                    <input
                      type="text"
                      name="nameAr"
                      value={formData.nameAr}
                      onChange={handleChange}
                      className="nash-input"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1F2937] mb-2">الاسم بالإنجليزية</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="nash-input"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#1F2937] mb-2">الفئة</label>
                    <select
                      value={formData.category}
                      onChange={handleCategoryChange}
                      className="nash-input"
                      required
                    >
                      <option value="">اختر الفئة</option>
                      {categories.map(cat => (
                        <option key={cat.name} value={cat.name}>{cat.nameAr}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1F2937] mb-2">الحرفي</label>
                    <input
                      type="text"
                      name="artisanName"
                      value={formData.artisanName}
                      onChange={handleChange}
                      className="nash-input"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#1F2937] mb-2">السعر</label>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      className="nash-input"
                      min="0"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1F2937] mb-2">السعر الأصلي (اختياري)</label>
                    <input
                      type="number"
                      name="originalPrice"
                      value={formData.originalPrice || ''}
                      onChange={handleChange}
                      className="nash-input"
                      min="0"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1F2937] mb-2">الكمية</label>
                    <input
                      type="number"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      className="nash-input"
                      min="0"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#1F2937] mb-2">الوصف بالعربية</label>
                    <textarea
                      name="descriptionAr"
                      value={formData.descriptionAr}
                      onChange={handleChange}
                      className="nash-input h-24 resize-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1F2937] mb-2">الوصف بالإنجليزية</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      className="nash-input h-24 resize-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1F2937] mb-2">رابط الصورة</label>
                  <input
                    type="url"
                    name="images"
                    value={formData.images[0]}
                    onChange={(e) => setFormData(prev => ({ ...prev, images: [e.target.value] }))}
                    className="nash-input"
                    placeholder="https://example.com/image.jpg"
                    required
                  />
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={formData.featured}
                    onChange={(e) => setFormData(prev => ({ ...prev, featured: e.target.checked }))}
                    className="w-4 h-4 text-[#8B5A2B] rounded border-[#E9DACB]"
                  />
                  <label htmlFor="featured" className="text-sm text-[#1F2937]">منتج مميز</label>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 nash-btn-secondary"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    className="flex-1 nash-btn-primary flex items-center justify-center gap-2"
                  >
                    <Save className="w-5 h-5" />
                    حفظ
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation */}
      <AnimatePresence>
        {showDeleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 max-w-md w-full text-center"
            >
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-[#1F2937] mb-2">حذف المنتج</h3>
              <p className="text-gray-500 mb-6">
                هل أنت متأكد من حذف هذا المنتج؟ لا يمكن التراجع عن هذا الإجراء.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => setShowDeleteConfirm(null)}
                  className="flex-1 nash-btn-secondary"
                >
                  إلغاء
                </button>
                <button
                  onClick={() => handleDelete(showDeleteConfirm)}
                  className="flex-1 bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
                >
                  حذف
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ManageProducts;
