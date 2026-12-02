'use client';

import React, { useEffect, useState, useRef } from 'react';
import {
  Plus,
  Search,
  Edit,
  Trash2,
  X,
  AlertCircle,
  Upload,
  Video as VideoIcon,
  Image as ImageIcon,
  Check,
  Film,
  Sparkles,
} from 'lucide-react';
import { Product, Category } from '@/types';
import { formatPKR } from '@/lib/formatters';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  // Modal State for Add / Edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form Fields
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [price, setPrice] = useState<number>(1000);
  const [salePrice, setSalePrice] = useState<string>('');
  const [stock, setStock] = useState<number>(20);
  const [sku, setSku] = useState('');
  const [description, setDescription] = useState('');
  const [featured, setFeatured] = useState(false);
  const [bestseller, setBestseller] = useState(false);
  const [newArrival, setNewArrival] = useState(false);
  const [status, setStatus] = useState<'published' | 'draft'>('published');

  // Media upload states (direct file uploads)
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [uploadedVideo, setUploadedVideo] = useState<string>('');
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [uploadStatus, setUploadStatus] = useState<string>('');

  // Optional manual URL input toggle
  const [showUrlInputs, setShowUrlInputs] = useState(false);
  const [manualUrl, setManualUrl] = useState('');

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ text: string; isError: boolean } | null>(null);

  const imageFileInputRef = useRef<HTMLInputElement>(null);
  const videoFileInputRef = useRef<HTMLInputElement>(null);

  const fetchData = async () => {
    try {
      const [prodRes, catRes] = await Promise.all([
        fetch('/api/admin/products'),
        fetch('/api/admin/categories'),
      ]);

      const prodData = await prodRes.json();
      const catData = await catRes.json();

      if (prodData.products) setProducts(prodData.products);
      if (catData.categories) setCategories(catData.categories);
    } catch (err) {
      console.error('Failed to load products/categories:', err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openAddModal = () => {
    setEditingProduct(null);
    setName('');
    setSlug('');
    setCategoryId(categories[0]?.id || 'cat-prayer');
    setPrice(2500);
    setSalePrice('');
    setStock(25);
    setSku(`TIL-SKU-${Math.floor(1000 + Math.random() * 9000)}`);
    setDescription('');
    setUploadedImages([]);
    setUploadedVideo('');
    setFeatured(false);
    setBestseller(false);
    setNewArrival(true);
    setStatus('published');
    setIsModalOpen(true);
    setMessage(null);
    setShowUrlInputs(false);
    setManualUrl('');
  };

  const openEditModal = (p: Product) => {
    setEditingProduct(p);
    setName(p.name);
    setSlug(p.slug);
    setCategoryId(p.categoryId);
    setPrice(p.price);
    setSalePrice(p.salePrice ? String(p.salePrice) : '');
    setStock(p.stock);
    setSku(p.sku);
    setDescription(p.description);
    setUploadedImages(p.images || []);
    setUploadedVideo(p.video || '');
    setFeatured(p.featured);
    setBestseller(p.bestseller);
    setNewArrival(p.newArrival);
    setStatus(p.status);
    setIsModalOpen(true);
    setMessage(null);
    setShowUrlInputs(false);
    setManualUrl('');
  };

  // Direct File Upload handler (handles both pictures and videos)
  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    isVideo: boolean = false
  ) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setUploadStatus(`Uploading ${files.length} file(s)...`);

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const formData = new FormData();
      formData.append('file', file);

      try {
        const res = await fetch('/api/admin/upload', {
          method: 'POST',
          body: formData,
        });

        const data = await res.json();
        if (res.ok && data.success) {
          if (data.type === 'video' || isVideo) {
            setUploadedVideo(data.url);
          } else {
            setUploadedImages((prev) => [...prev, data.url]);
          }
        } else {
          alert(data.message || 'Failed to upload file');
        }
      } catch (err) {
        alert('Connection error during upload.');
      }
    }

    setIsUploading(false);
    setUploadStatus('');
    e.target.value = '';
  };

  const removeImage = (indexToRemove: number) => {
    setUploadedImages((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const removeVideo = () => {
    setUploadedVideo('');
  };

  const addManualImageUrl = () => {
    if (!manualUrl.trim()) return;
    setUploadedImages((prev) => [...prev, manualUrl.trim()]);
    setManualUrl('');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    // If no images uploaded, use default placeholder
    const finalImages =
      uploadedImages.length > 0
        ? uploadedImages
        : [
            'https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=800&q=80',
          ];

    const payload = {
      id: editingProduct?.id,
      name: name.trim(),
      slug: slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
      categoryId,
      price: Number(price),
      salePrice: salePrice ? Number(salePrice) : null,
      stock: Number(stock),
      sku: sku.trim(),
      description: description.trim(),
      images: finalImages,
      video: uploadedVideo.trim() || undefined,
      featured,
      bestseller,
      newArrival,
      status,
    };

    try {
      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setMessage({ text: data.message || 'Failed to save product', isError: true });
        setSaving(false);
        return;
      }

      setIsModalOpen(false);
      await fetchData();
    } catch (_err) {
      setMessage({ text: 'Error saving product', isError: true });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, prodName: string) => {
    if (!confirm(`Are you sure you want to permanently delete "${prodName}"?`)) return;

    try {
      const res = await fetch(`/api/admin/products?id=${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        await fetchData();
      }
    } catch (_err) {
      alert('Error deleting product');
    }
  };

  const filtered = products.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase());
    const matchCat = !selectedCategory || p.categoryId === selectedCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
            Products & Store Inventory
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Manage your store items, upload photos & videos directly from your device, and configure pricing.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-gold-200 text-xs font-cinzel font-semibold tracking-wider shadow-sm transition"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by product name or SKU..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600"
          />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full sm:w-56 px-3 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600 bg-white"
          >
            <option value="">All Categories ({categories.length})</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50/50 text-gray-400 uppercase font-semibold">
                <th className="py-3.5 px-4">Product</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">SKU</th>
                <th className="py-3.5 px-4">Price (PKR)</th>
                <th className="py-3.5 px-4">Stock</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {filtered.map((prod) => (
                <tr key={prod.id} className="hover:bg-gray-50/70 transition">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-gray-100 border border-gray-200 flex-shrink-0">
                        <img
                          src={prod.images[0] || 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=200&q=80'}
                          alt={prod.name}
                          className="w-full h-full object-cover"
                        />
                        {prod.video && (
                          <span className="absolute bottom-0.5 right-0.5 px-1 py-0.5 bg-black/80 text-white rounded text-[8px] font-bold flex items-center gap-0.5">
                            <Film className="w-2.5 h-2.5 text-gold-400" />
                          </span>
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-emerald-950 font-serif">{prod.name}</p>
                        <div className="flex flex-wrap items-center gap-1.5 mt-0.5 text-[10px] text-gray-400">
                          {prod.video && (
                            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-purple-50 text-purple-700 font-medium border border-purple-200">
                              <Film className="w-2.5 h-2.5" /> Video
                            </span>
                          )}
                          {prod.images.length > 1 && (
                            <span className="text-gray-500 font-medium">
                              • {prod.images.length} photos
                            </span>
                          )}
                          {prod.featured && <span className="text-gold-700 font-semibold">• Featured</span>}
                          {prod.bestseller && <span className="text-orange-600 font-semibold">• Bestseller</span>}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-medium">{prod.categoryName}</td>
                  <td className="py-3.5 px-4 font-mono text-gray-500">{prod.sku}</td>
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-emerald-950 font-serif">
                      {formatPKR(prod.salePrice ?? prod.price)}
                    </span>
                    {prod.salePrice && (
                      <span className="text-[10px] text-gray-400 line-through block">
                        {formatPKR(prod.price)}
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`font-semibold ${
                        prod.stock < 5 ? 'text-amber-700 font-bold' : 'text-gray-900'
                      }`}
                    >
                      {prod.stock} units
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase ${
                        prod.status === 'published'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      {prod.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEditModal(prod)}
                        className="p-1.5 text-gray-500 hover:text-emerald-900 rounded-lg hover:bg-gray-100 transition"
                        title="Edit product"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(prod.id, prod.name)}
                        className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition"
                        title="Delete product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-gray-100 my-8 space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div>
                <h3 className="font-serif font-bold text-xl text-emerald-950">
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
                </h3>
                <p className="text-xs text-gray-500">
                  Upload photos and videos directly from your phone or PC.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {message && (
              <div
                className={`p-3 rounded-xl text-xs font-semibold flex items-center gap-2 ${
                  message.isError
                    ? 'bg-red-50 text-red-700 border border-red-200'
                    : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                }`}
              >
                <AlertCircle className="w-4 h-4" />
                <span>{message.text}</span>
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-5">
              {/* Product Name & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Product Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Royal Velvet Janamaz"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600 bg-white"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Pricing & Stock */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Regular Price (PKR) *
                  </label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Sale Price (PKR, Optional)
                  </label>
                  <input
                    type="number"
                    value={salePrice}
                    onChange={(e) => setSalePrice(e.target.value)}
                    placeholder="Leave empty if regular"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Stock Quantity *
                  </label>
                  <input
                    type="number"
                    required
                    value={stock}
                    onChange={(e) => setStock(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              {/* SKU & Publication Status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    SKU Identifier *
                  </label>
                  <input
                    type="text"
                    required
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Publication Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as 'published' | 'draft')}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600 bg-white"
                  >
                    <option value="published">Published (Visible in store)</option>
                    <option value="draft">Draft (Hidden)</option>
                  </select>
                </div>
              </div>

              {/* DIRECT PHOTO UPLOAD SECTION */}
              <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-emerald-950 flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-emerald-800" />
                    <span>Product Pictures (Upload from Device)</span>
                  </label>
                  <span className="text-[11px] text-gray-500">
                    {uploadedImages.length} picture(s) added
                  </span>
                </div>

                {/* Upload Button */}
                <input
                  type="file"
                  ref={imageFileInputRef}
                  onChange={(e) => handleFileUpload(e, false)}
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  multiple
                  className="hidden"
                />

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => imageFileInputRef.current?.click()}
                    disabled={isUploading}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-gold-200 text-xs font-semibold shadow-sm transition disabled:opacity-50"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Upload Pictures from PC / Mobile</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowUrlInputs(!showUrlInputs)}
                    className="text-xs text-gray-500 hover:text-emerald-900 underline"
                  >
                    {showUrlInputs ? 'Hide URL input' : 'Or paste image URL'}
                  </button>
                </div>

                {/* Optional manual URL input */}
                {showUrlInputs && (
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="url"
                      placeholder="Paste image URL (https://...)"
                      value={manualUrl}
                      onChange={(e) => setManualUrl(e.target.value)}
                      className="flex-1 px-3 py-1.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600"
                    />
                    <button
                      type="button"
                      onClick={addManualImageUrl}
                      className="px-3 py-1.5 rounded-xl bg-gray-200 hover:bg-gray-300 text-gray-800 text-xs font-medium"
                    >
                      Add
                    </button>
                  </div>
                )}

                {/* Image Thumbnails Preview Grid */}
                {uploadedImages.length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 pt-2">
                    {uploadedImages.map((imgUrl, index) => (
                      <div
                        key={index}
                        className="relative group aspect-square rounded-xl overflow-hidden border-2 border-emerald-300 bg-white shadow-sm"
                      >
                        <img
                          src={imgUrl}
                          alt={`Uploaded preview ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                        {index === 0 && (
                          <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-emerald-950/90 text-gold-300 text-[9px] font-bold">
                            Main Cover
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute top-1 right-1 p-1 rounded-full bg-red-600 text-white opacity-80 hover:opacity-100 shadow-md transition"
                          title="Remove picture"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* DIRECT VIDEO UPLOAD SECTION */}
              <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-purple-950 flex items-center gap-1.5">
                    <VideoIcon className="w-4 h-4 text-purple-800" />
                    <span>Product Video (Upload MP4 / WebM)</span>
                  </label>
                  {uploadedVideo && (
                    <span className="text-[11px] text-purple-700 font-semibold flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Video attached
                    </span>
                  )}
                </div>

                <input
                  type="file"
                  ref={videoFileInputRef}
                  onChange={(e) => handleFileUpload(e, true)}
                  accept="video/mp4,video/webm,video/ogg,video/quicktime"
                  className="hidden"
                />

                {!uploadedVideo ? (
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => videoFileInputRef.current?.click()}
                      disabled={isUploading}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-900 hover:bg-purple-800 text-white text-xs font-semibold shadow-sm transition disabled:opacity-50"
                    >
                      <Film className="w-4 h-4 text-purple-300" />
                      <span>Upload Product Video from Device</span>
                    </button>
                    <span className="text-[11px] text-gray-500">
                      MP4 or WebM (up to 100MB)
                    </span>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="relative rounded-2xl overflow-hidden bg-black max-w-sm aspect-video shadow-md border border-purple-300">
                      <video
                        src={uploadedVideo}
                        controls
                        className="w-full h-full object-contain"
                      />
                      <button
                        type="button"
                        onClick={removeVideo}
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-red-600 text-white shadow-md hover:bg-red-700 transition"
                        title="Remove video"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[11px] text-purple-800">
                      Video will play in the product page gallery for customers.
                    </p>
                  </div>
                )}
              </div>

              {isUploading && (
                <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 text-xs font-medium flex items-center gap-2 animate-pulse">
                  <Upload className="w-4 h-4 animate-bounce" />
                  <span>{uploadStatus || 'Uploading file to server...'}</span>
                </div>
              )}

              {/* Description */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Product Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Enter details about materials, dimensions, and craft..."
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600"
                />
              </div>

              {/* Flags */}
              <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-gray-700">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="rounded text-emerald-800"
                  />
                  <span>Featured Product</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={bestseller}
                    onChange={(e) => setBestseller(e.target.checked)}
                    className="rounded text-emerald-800"
                  />
                  <span>Bestseller</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newArrival}
                    onChange={(e) => setNewArrival(e.target.checked)}
                    className="rounded text-emerald-800"
                  />
                  <span>New Arrival</span>
                </label>
              </div>

              {/* Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || isUploading}
                  className="px-6 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-gold-200 text-xs font-cinzel font-bold tracking-wider shadow-sm transition disabled:opacity-50 flex items-center gap-2"
                >
                  {saving ? (
                    <span>Saving Product...</span>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 text-gold-300" />
                      <span>{editingProduct ? 'Update Product' : 'Save & Publish Product'}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
