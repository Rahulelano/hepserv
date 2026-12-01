import { useState, useEffect, useRef, useMemo } from 'react';
import {
  Upload,
  Image as ImageIcon,
  Video as VideoIcon,
  Plus,
  Trash2,
  Edit3,
  Search,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  X,
  FolderOpen,
  ArrowLeft,
  Layers,
  Database,
  Radio,
  Clock,
  Loader2,
  Play,
  Lock,
  User,
  Eye,
  EyeOff,
  LogOut,
  ShieldCheck,
} from 'lucide-react';
import {
  fetchGalleryItems,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
  checkBackendHealth,
  adminLogin,
  adminLogout,
  adminVerify,
  getStoredAuthToken,
  getStoredAdminUser,
  getMediaUrl,
  formatBytes,
  BackendGalleryItem,
  AdminUser,
  API_BASE_URL,
} from '@/lib/api';

type AdminDashboardProps = {
  navigate?: (path: string) => void;
};

const CATEGORY_OPTIONS = [
  { value: 'ac', label: 'Air Conditioner' },
  { value: 'washing-machine', label: 'Washing Machine' },
  { value: 'refrigerator', label: 'Refrigerator' },
  { value: 'microwave', label: 'Microwave Oven' },
  { value: 'tv', label: 'Smart TV' },
  { value: 'general', label: 'General / Workshop' },
];

export default function AdminDashboard({ navigate }: AdminDashboardProps) {
  // Authentication States
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => !!getStoredAuthToken());
  const [adminUser, setAdminUser] = useState<AdminUser | null>(() => getStoredAdminUser());
  const [loginUsername, setLoginUsername] = useState<string>('');
  const [loginPassword, setLoginPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [loginLoading, setLoginLoading] = useState<boolean>(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Data States
  const [items, setItems] = useState<BackendGalleryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [serverHealth, setServerHealth] = useState<{ status: string; database: string }>({
    status: 'checking',
    database: 'checking',
  });

  // Filter & Search States
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');

  // Modal States
  const [isUploadModalOpen, setIsUploadModalOpen] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<BackendGalleryItem | null>(null);

  // Form States (for Add & Edit)
  const [formTitle, setFormTitle] = useState<string>('');
  const [formCategory, setFormCategory] = useState<string>('ac');
  const [formDescription, setFormDescription] = useState<string>('');
  const [formLocation, setFormLocation] = useState<string>('Coimbatore');
  const [formFile, setFormFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [detectedType, setDetectedType] = useState<'image' | 'video'>('image');
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [submitting, setSubmitting] = useState<boolean>(false);

  // Toast State
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const editFileInputRef = useRef<HTMLInputElement | null>(null);

  // Trigger Toast Notification
  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ type, message });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Verify Auth on mount
  useEffect(() => {
    if (getStoredAuthToken()) {
      adminVerify().then((user) => {
        if (user) {
          setIsAuthenticated(true);
          setAdminUser(user);
        } else {
          setIsAuthenticated(false);
          setAdminUser(null);
        }
      });
    }
  }, []);

  // Load Data & Check Backend Health
  const loadData = async () => {
    setLoading(true);
    try {
      const health = await checkBackendHealth();
      setServerHealth(health);

      const data = await fetchGalleryItems();
      setItems(data);
    } catch (err: any) {
      console.error('Failed to load gallery data:', err);
      showToast('error', 'Could not reach backend API at ' + API_BASE_URL);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
      const interval = setInterval(() => {
        checkBackendHealth().then(setServerHealth);
      }, 15000);
      return () => clearInterval(interval);
    }
  }, [isAuthenticated]);

  // Handle Login
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoginLoading(true);

    try {
      const result = await adminLogin({
        username: loginUsername.trim(),
        password: loginPassword,
      });

      setIsAuthenticated(true);
      setAdminUser(result.user);
      showToast('success', `Welcome back, ${result.user.username}!`);
      loadData();
    } catch (err: any) {
      console.error('Login error:', err);
      if (!err.response) {
        setLoginError(
          'Cannot connect to backend server. Please verify backend is running on port 5874 (cd backend && npm start).'
        );
      } else {
        setLoginError(
          err.response?.data?.message ||
            'Invalid username or password. Please try again.'
        );
      }
    } finally {
      setLoginLoading(false);
    }
  };

  // Handle Logout
  const handleLogout = () => {
    adminLogout();
    setIsAuthenticated(false);
    setAdminUser(null);
    showToast('success', 'Logged out of admin dashboard successfully.');
  };

  // Handle File Selection via File Manager
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFormFile(file);
    const isVideo = file.type.startsWith('video/');
    setDetectedType(isVideo ? 'video' : 'image');

    const previewUrl = URL.createObjectURL(file);
    setFilePreview(previewUrl);

    if (!formTitle) {
      const cleanName = file.name
        .replace(/\.[^/.]+$/, '')
        .replace(/[_-]/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());
      setFormTitle(cleanName);
    }
  };

  // Open Create Modal
  const openCreateModal = () => {
    setFormTitle('');
    setFormCategory('ac');
    setFormDescription('');
    setFormLocation('Coimbatore');
    setFormFile(null);
    setFilePreview(null);
    setDetectedType('image');
    setUploadProgress(0);
    setIsUploadModalOpen(true);
  };

  // Open Edit Modal
  const openEditModal = (item: BackendGalleryItem) => {
    setSelectedItem(item);
    setFormTitle(item.title);
    setFormCategory(item.category || 'general');
    setFormDescription(item.description || '');
    setFormLocation(item.location || 'Coimbatore');
    setFormFile(null);
    setFilePreview(null);
    setDetectedType(item.mediaType);
    setUploadProgress(0);
    setIsEditModalOpen(true);
  };

  // Open Delete Modal
  const openDeleteModal = (item: BackendGalleryItem) => {
    setSelectedItem(item);
    setIsDeleteModalOpen(true);
  };

  // Submit Create (Upload File + Form Data)
  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formFile) {
      showToast('error', 'Please select a photo or video file from your file manager.');
      return;
    }
    if (!formTitle.trim()) {
      showToast('error', 'Please enter a title for this media.');
      return;
    }

    setSubmitting(true);
    setUploadProgress(10);

    try {
      const formData = new FormData();
      formData.append('media', formFile);
      formData.append('title', formTitle.trim());
      formData.append('category', formCategory);
      formData.append('description', formDescription.trim());
      formData.append('location', formLocation.trim());

      const newItem = await createGalleryItem(formData, (percent) => {
        setUploadProgress(percent);
      });

      setItems((prev) => [newItem, ...prev]);
      setIsUploadModalOpen(false);
      showToast('success', `${detectedType === 'video' ? 'Video' : 'Photo'} uploaded successfully!`);
    } catch (err: any) {
      console.error('Error creating gallery item:', err);
      if (err.response?.status === 401) {
        handleLogout();
        showToast('error', 'Session expired. Please log in again.');
      } else {
        showToast('error', err.response?.data?.message || 'Upload failed. Ensure backend server is running on port 5874.');
      }
    } finally {
      setSubmitting(false);
      setUploadProgress(0);
    }
  };

  // Submit Edit (Update Metadata + Optional Replacement File)
  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem) return;
    if (!formTitle.trim()) {
      showToast('error', 'Please enter a title.');
      return;
    }

    setSubmitting(true);

    try {
      const formData = new FormData();
      if (formFile) {
        formData.append('media', formFile);
      }
      formData.append('title', formTitle.trim());
      formData.append('category', formCategory);
      formData.append('description', formDescription.trim());
      formData.append('location', formLocation.trim());

      const updated = await updateGalleryItem(selectedItem._id, formData, (percent) => {
        setUploadProgress(percent);
      });

      setItems((prev) => prev.map((item) => (item._id === updated._id ? updated : item)));
      setIsEditModalOpen(false);
      showToast('success', 'Media item updated successfully!');
    } catch (err: any) {
      console.error('Error updating gallery item:', err);
      if (err.response?.status === 401) {
        handleLogout();
        showToast('error', 'Session expired. Please log in again.');
      } else {
        showToast('error', err.response?.data?.message || 'Update failed.');
      }
    } finally {
      setSubmitting(false);
      setUploadProgress(0);
    }
  };

  // Confirm Delete
  const handleDeleteConfirm = async () => {
    if (!selectedItem) return;

    setSubmitting(true);
    try {
      await deleteGalleryItem(selectedItem._id);
      setItems((prev) => prev.filter((item) => item._id !== selectedItem._id));
      setIsDeleteModalOpen(false);
      showToast('success', 'Item deleted from database and file manager.');
    } catch (err: any) {
      console.error('Error deleting gallery item:', err);
      if (err.response?.status === 401) {
        handleLogout();
        showToast('error', 'Session expired. Please log in again.');
      } else {
        showToast('error', err.response?.data?.message || 'Failed to delete item.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  // Filtered List
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch =
        !searchTerm.trim() ||
        item.title.toLowerCase().includes(searchTerm.toLowerCase().trim()) ||
        item.location?.toLowerCase().includes(searchTerm.toLowerCase().trim());
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;
      const matchesType =
        selectedType === 'all' || item.mediaType === selectedType;
      return matchesSearch && matchesCategory && matchesType;
    });
  }, [items, searchTerm, selectedCategory, selectedType]);

  const totalCount = items.length;
  const photosCount = items.filter((i) => i.mediaType === 'image').length;
  const videosCount = items.filter((i) => i.mediaType === 'video').length;

  // ==================== 1. LOGIN SCREEN (When Not Authenticated) ====================
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-blue-50/30 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 relative overflow-hidden">
          {/* Top Decorative Header */}
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-[#004fa0] text-white flex items-center justify-center mx-auto mb-3 shadow-lg shadow-blue-900/20">
              <Lock className="w-8 h-8 text-[#fc6102]" />
            </div>
            <h1 className="text-2xl font-black text-[#004fa0] tracking-tight">
              Hap Serv Admin Login
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Please enter your credentials to manage gallery photos and videos.
            </p>
          </div>

          {/* Error Banner */}
          {loginError && (
            <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2.5 text-xs font-bold text-red-700 animate-fade-in">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#004fa0] uppercase tracking-wider mb-1.5">
                Username
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  required
                  autoFocus
                  placeholder="Enter username"
                  value={loginUsername}
                  onChange={(e) => setLoginUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#fc6102] focus:ring-2 focus:ring-orange-500/20"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#004fa0] uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full pl-10 pr-11 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#fc6102] focus:ring-2 focus:ring-orange-500/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full py-3.5 rounded-xl bg-[#fc6102] hover:bg-[#e05500] text-white font-bold text-sm shadow-lg shadow-orange-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98 disabled:opacity-60"
            >
              {loginLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Sign In to Admin Panel</span>
                </>
              )}
            </button>
          </form>

          {/* Back to Public Gallery */}
          <div className="mt-6 pt-4 border-t border-slate-100 text-center">
            <button
              onClick={() => (navigate ? navigate('/gallery') : (window.location.hash = '/gallery'))}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#004fa0] hover:text-[#fc6102] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Public Website</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==================== 2. ADMIN DASHBOARD (When Authenticated) ====================
  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col font-sans">
      {/* TOP ADMIN NAVBAR */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          {/* Brand & Badge */}
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-[#004fa0] text-white flex items-center justify-center font-black text-lg shadow-sm">
              H
            </span>
            <div>
              <h1 className="text-base sm:text-lg font-black text-[#004fa0] tracking-tight flex items-center gap-2">
                <span>Hap Serv Admin Panel</span>
                <span className="px-2 py-0.5 rounded-full bg-orange-100 text-[#fc6102] text-[10px] font-bold uppercase tracking-wider">
                  Gallery Manager
                </span>
              </h1>
              <p className="text-xs text-slate-500 font-medium">
                Connected to MongoDB (Port 5874) • Authenticated
              </p>
            </div>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Backend Server Status Indicator */}
            <div
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold ${
                serverHealth.database === 'connected'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-amber-50 text-amber-700 border-amber-200'
              }`}
              title={`API: ${API_BASE_URL}`}
            >
              <Radio
                className={`w-3.5 h-3.5 ${
                  serverHealth.database === 'connected'
                    ? 'text-emerald-500 animate-pulse'
                    : 'text-amber-500'
                }`}
              />
              <span>
                {serverHealth.database === 'connected'
                  ? 'MongoDB Connected (:5874)'
                  : 'Backend Offline (:5874)'}
              </span>
            </div>

            {/* View Public Website */}
            <button
              onClick={() => (navigate ? navigate('/gallery') : (window.location.hash = '/gallery'))}
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors flex items-center gap-1.5 border border-slate-200 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Public Gallery</span>
            </button>

            {/* Upload Button */}
            <button
              onClick={openCreateModal}
              className="px-4 py-2 rounded-xl bg-[#fc6102] hover:bg-[#e05500] text-white text-xs sm:text-sm font-bold shadow-md shadow-orange-500/25 transition-all flex items-center gap-2 cursor-pointer active:scale-95"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Upload Photo / Video</span>
            </button>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="p-2 sm:px-3 sm:py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Logout from Admin Panel"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN BODY */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* STATS OVERVIEW CARDS */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-3.5">
            <span className="w-11 h-11 rounded-xl bg-blue-50 text-[#004fa0] flex items-center justify-center font-bold">
              <Layers className="w-5 h-5" />
            </span>
            <div>
              <p className="text-xs font-semibold text-slate-500">Total Media</p>
              <p className="text-xl sm:text-2xl font-black text-[#004fa0]">{totalCount}</p>
            </div>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-3.5">
            <span className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <ImageIcon className="w-5 h-5" />
            </span>
            <div>
              <p className="text-xs font-semibold text-slate-500">Photos</p>
              <p className="text-xl sm:text-2xl font-black text-emerald-700">{photosCount}</p>
            </div>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-3.5">
            <span className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
              <VideoIcon className="w-5 h-5" />
            </span>
            <div>
              <p className="text-xs font-semibold text-slate-500">Videos</p>
              <p className="text-xl sm:text-2xl font-black text-purple-700">{videosCount}</p>
            </div>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-3.5">
            <span className="w-11 h-11 rounded-xl bg-orange-50 text-[#fc6102] flex items-center justify-center font-bold">
              <Database className="w-5 h-5" />
            </span>
            <div>
              <p className="text-xs font-semibold text-slate-500">Logged in as</p>
              <p className="text-xs sm:text-sm font-black text-[#004fa0] truncate max-w-[130px]">
                {adminUser?.username || 'admin'}
              </p>
            </div>
          </div>
        </div>

        {/* CONTROLS: SEARCH, FILTERS & REFRESH */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3.5">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by title, appliance model, or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#fc6102] focus:ring-2 focus:ring-orange-500/20"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-[#004fa0] focus:outline-none focus:border-[#fc6102] cursor-pointer"
            >
              <option value="all">All Categories</option>
              {CATEGORY_OPTIONS.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>

            {/* Media Type Toggle */}
            <div className="flex items-center rounded-xl bg-slate-100 p-1 border border-slate-200">
              <button
                onClick={() => setSelectedType('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedType === 'all'
                    ? 'bg-white text-[#004fa0] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setSelectedType('image')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedType === 'image'
                    ? 'bg-white text-[#004fa0] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Photos</span>
              </button>
              <button
                onClick={() => setSelectedType('video')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedType === 'video'
                    ? 'bg-white text-[#004fa0] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <VideoIcon className="w-3.5 h-3.5" />
                <span>Videos</span>
              </button>
            </div>

            {/* Refresh */}
            <button
              onClick={loadData}
              disabled={loading}
              title="Refresh Media List"
              className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-[#fc6102]' : ''}`} />
            </button>
          </div>
        </div>

        {/* MEDIA GRID / LIST */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-sm sm:text-base font-bold text-[#004fa0] flex items-center gap-2">
              <span>Uploaded Media Items</span>
              <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold">
                {filteredItems.length}
              </span>
            </h2>
            <p className="text-xs text-slate-500 hidden sm:block">
              Click &quot;Edit&quot; to update details or replacement media, &quot;Delete&quot; to remove.
            </p>
          </div>

          {loading ? (
            <div className="py-20 text-center flex flex-col items-center justify-center">
              <Loader2 className="w-8 h-8 text-[#fc6102] animate-spin mb-3" />
              <p className="text-sm font-bold text-slate-600">Loading gallery records from MongoDB...</p>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="py-16 px-4 text-center">
              <div className="w-16 h-16 rounded-2xl bg-orange-50 text-[#fc6102] flex items-center justify-center mx-auto mb-4 border border-orange-200">
                <FolderOpen className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-slate-800 mb-1">No Media Files Found</h3>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto mb-5">
                {searchTerm || selectedCategory !== 'all' || selectedType !== 'all'
                  ? 'No items match your active search and filter settings.'
                  : 'Your gallery database is currently empty. Upload your first appliance photo or video using the file manager.'}
              </p>
              <button
                onClick={openCreateModal}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#fc6102] text-white text-xs font-bold hover:bg-[#e05500] shadow-sm transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Upload From File Manager</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4 sm:p-5">
              {filteredItems.map((item) => (
                <div
                  key={item._id}
                  className="group rounded-2xl bg-white border border-slate-200 hover:border-[#fc6102] hover:shadow-md transition-all flex flex-col overflow-hidden"
                >
                  {/* Media Thumbnail Container */}
                  <div className="relative h-44 w-full bg-slate-900 overflow-hidden flex items-center justify-center">
                    {item.mediaType === 'video' ? (
                      <div className="relative w-full h-full flex items-center justify-center bg-neutral-950">
                        <video
                          src={getMediaUrl(item.mediaUrl)}
                          className="w-full h-full object-contain"
                          preload="metadata"
                        />
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center pointer-events-none">
                          <span className="w-10 h-10 rounded-full bg-white/90 text-[#fc6102] flex items-center justify-center shadow-lg">
                            <Play className="w-5 h-5 fill-current ml-0.5" />
                          </span>
                        </div>
                      </div>
                    ) : (
                      <img
                        src={getMediaUrl(item.mediaUrl)}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                      />
                    )}

                    {/* Top Media Type Badge */}
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-md text-[10px] font-bold text-white flex items-center gap-1">
                        {item.mediaType === 'video' ? (
                          <>
                            <VideoIcon className="w-3 h-3 text-purple-400" />
                            <span>Video</span>
                          </>
                        ) : (
                          <>
                            <ImageIcon className="w-3 h-3 text-cyan-400" />
                            <span>Photo</span>
                          </>
                        )}
                      </span>
                    </div>

                    {/* Top Category Badge */}
                    <div className="absolute top-2.5 right-2.5">
                      <span className="px-2 py-0.5 rounded-md bg-white/90 backdrop-blur-md text-[10px] font-bold text-[#004fa0] border border-slate-200">
                        {CATEGORY_OPTIONS.find((c) => c.value === item.category)?.label || item.category}
                      </span>
                    </div>
                  </div>

                  {/* Metadata Content */}
                  <div className="p-3.5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-[#004fa0] leading-snug line-clamp-2 mb-1">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 flex items-center gap-2">
                        <span>{item.location || 'Coimbatore'}</span>
                        {item.size ? <span>• {formatBytes(item.size)}</span> : null}
                      </p>
                    </div>

                    {/* Action Buttons: Edit & Delete */}
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                      <span className="text-[10px] text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(item.createdAt).toLocaleDateString()}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => openEditModal(item)}
                          className="p-1.5 rounded-lg bg-slate-50 hover:bg-blue-50 text-slate-600 hover:text-[#004fa0] border border-slate-200 transition-colors"
                          title="Edit Media Details"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => openDeleteModal(item)}
                          className="p-1.5 rounded-lg bg-slate-50 hover:bg-red-50 text-slate-600 hover:text-red-600 border border-slate-200 transition-colors"
                          title="Delete from Gallery & Database"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* UPLOAD MODAL (Add Photo / Video via File Manager) */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h3 className="text-base font-black text-[#004fa0] flex items-center gap-2">
                <Upload className="w-4 h-4 text-[#fc6102]" />
                <span>Upload Media from Device</span>
              </h3>
              <button
                onClick={() => setIsUploadModalOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="p-6 overflow-y-auto space-y-4">
              {/* File Dropzone / File Manager Trigger */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Choose Photo or Video *
                </label>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/jpeg,image/png,image/webp,image/svg+xml,video/mp4,video/webm,video/quicktime,video/x-matroska"
                  className="hidden"
                />

                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-slate-300 hover:border-[#fc6102] rounded-2xl p-5 text-center cursor-pointer transition-colors bg-slate-50/50 hover:bg-orange-50/30 flex flex-col items-center justify-center"
                >
                  {filePreview ? (
                    <div className="w-full space-y-2">
                      <div className="h-40 w-full rounded-xl overflow-hidden bg-black flex items-center justify-center">
                        {detectedType === 'video' ? (
                          <video src={filePreview} controls className="h-full max-w-full" />
                        ) : (
                          <img src={filePreview} alt="Preview" className="h-full object-contain" />
                        )}
                      </div>
                      <p className="text-xs font-bold text-[#004fa0] truncate">
                        {formFile?.name} ({formatBytes(formFile?.size)})
                      </p>
                      <span className="text-[11px] text-[#fc6102] underline font-medium">
                        Click to choose a different file
                      </span>
                    </div>
                  ) : (
                    <div className="space-y-1.5 py-4">
                      <div className="w-12 h-12 rounded-2xl bg-orange-100 text-[#fc6102] flex items-center justify-center mx-auto mb-2">
                        <FolderOpen className="w-6 h-6" />
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-slate-700">
                        Click to select photo or video from File Manager
                      </p>
                      <p className="text-[11px] text-slate-400">
                        Supports JPG, PNG, WEBP, SVG & MP4, WEBM (Up to 100MB)
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Title Input */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Media Title / Repair Heading *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. LG Dual Inverter Split AC Outdoor Unit Servicing"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#fc6102]"
                />
              </div>

              {/* Category & Location Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Appliance Category
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-[#004fa0] focus:outline-none focus:border-[#fc6102] cursor-pointer"
                  >
                    {CATEGORY_OPTIONS.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Location in Coimbatore
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. RS Puram, Coimbatore"
                    value={formLocation}
                    onChange={(e) => setFormLocation(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-[#fc6102]"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Description / Technician Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Details of root cause diagnosis, genuine spare parts replaced, and warranty issued..."
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-[#fc6102] resize-none"
                />
              </div>

              {/* Upload Progress Bar */}
              {submitting && uploadProgress > 0 && (
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-bold text-slate-600">
                    <span>Uploading file...</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#fc6102] to-amber-500 transition-all duration-200"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Submit Buttons */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(false)}
                  disabled={submitting}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2.5 rounded-xl bg-[#fc6102] hover:bg-[#e05500] text-white text-xs font-bold shadow-md shadow-orange-500/25 transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Saving to MongoDB...</span>
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4" />
                      <span>Upload to Gallery</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT MODAL */}
      {isEditModalOpen && selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h3 className="text-base font-black text-[#004fa0] flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-[#fc6102]" />
                <span>Edit Media Item</span>
              </h3>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="p-6 overflow-y-auto space-y-4">
              {/* Current or Replacement Media Preview */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Media File (Click to replace with new file from File Manager)
                </label>
                <input
                  type="file"
                  ref={editFileInputRef}
                  onChange={handleFileChange}
                  accept="image/jpeg,image/png,image/webp,image/svg+xml,video/mp4,video/webm,video/quicktime,video/x-matroska"
                  className="hidden"
                />

                <div
                  onClick={() => editFileInputRef.current?.click()}
                  className="border-2 border-dashed border-slate-300 hover:border-[#fc6102] rounded-2xl p-3 text-center cursor-pointer transition-colors bg-slate-50 flex items-center gap-3"
                >
                  <div className="h-20 w-24 rounded-xl bg-black flex items-center justify-center shrink-0 overflow-hidden">
                    {filePreview ? (
                      detectedType === 'video' ? (
                        <video src={filePreview} className="h-full w-full object-cover" />
                      ) : (
                        <img src={filePreview} alt="New" className="h-full w-full object-contain" />
                      )
                    ) : selectedItem.mediaType === 'video' ? (
                      <video
                        src={getMediaUrl(selectedItem.mediaUrl)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <img
                        src={getMediaUrl(selectedItem.mediaUrl)}
                        alt="Current"
                        className="h-full w-full object-contain"
                      />
                    )}
                  </div>
                  <div className="text-left flex-1 min-w-0">
                    <p className="text-xs font-bold text-[#004fa0] truncate">
                      {formFile ? `New: ${formFile.name}` : selectedItem.title}
                    </p>
                    <p className="text-[11px] text-[#fc6102] font-semibold underline mt-0.5">
                      Choose replacement file from device
                    </p>
                  </div>
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Media Title *
                </label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#fc6102]"
                />
              </div>

              {/* Category & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Category
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-[#004fa0] focus:outline-none focus:border-[#fc6102] cursor-pointer"
                  >
                    {CATEGORY_OPTIONS.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Location
                  </label>
                  <input
                    type="text"
                    value={formLocation}
                    onChange={(e) => setFormLocation(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-[#fc6102]"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Description (Optional)
                </label>
                <textarea
                  rows={2}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-[#fc6102] resize-none"
                />
              </div>

              {/* Buttons */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  disabled={submitting}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2.5 rounded-xl bg-[#004fa0] hover:bg-[#003d7c] text-white text-xs font-bold shadow-md transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Saving Changes...</span>
                    </>
                  ) : (
                    <span>Save Changes</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {isDeleteModalOpen && selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200 p-6 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-7 h-7" />
            </div>

            <div>
              <h3 className="text-lg font-black text-slate-900">Delete This Media Item?</h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
                Are you sure you want to delete <span className="font-bold text-slate-800">&quot;{selectedItem.title}&quot;</span>? This will permanently delete the file from the uploads directory and remove it from MongoDB.
              </p>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsDeleteModalOpen(false)}
                disabled={submitting}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteConfirm}
                disabled={submitting}
                className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-md shadow-red-500/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
              >
                {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Yes, Delete</span>}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FLOATING TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce-in">
          <div
            className={`px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 border text-xs sm:text-sm font-bold ${
              toast.type === 'success'
                ? 'bg-emerald-600 text-white border-emerald-500 shadow-emerald-500/25'
                : 'bg-red-600 text-white border-red-500 shadow-red-500/25'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}
