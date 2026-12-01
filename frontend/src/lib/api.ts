import axios from 'axios';

export const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5874');

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

// Attach Authorization Bearer token to all outgoing requests if admin is logged in
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('hapserv_admin_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export type BackendGalleryItem = {
  _id: string;
  title: string;
  category: string;
  mediaType: 'image' | 'video';
  mediaUrl: string;
  originalFilename?: string;
  mimeType?: string;
  size?: number;
  description?: string;
  location?: string;
  featured?: boolean;
  createdAt: string;
  updatedAt: string;
};

export type AdminUser = {
  username: string;
  role: string;
};

// ==================== AUTHENTICATION APIS ====================

// Admin Login with credentials
export async function adminLogin(credentials: {
  username: string;
  password: string;
}): Promise<{ token: string; user: AdminUser }> {
  const response = await apiClient.post<{
    success: boolean;
    message: string;
    token: string;
    user: AdminUser;
  }>('/api/auth/login', credentials);

  if (response.data.token) {
    localStorage.setItem('hapserv_admin_token', response.data.token);
    localStorage.setItem('hapserv_admin_user', JSON.stringify(response.data.user));
  }

  return { token: response.data.token, user: response.data.user };
}

// Verify stored token with backend
export async function adminVerify(): Promise<AdminUser | null> {
  const token = localStorage.getItem('hapserv_admin_token');
  if (!token) return null;

  try {
    const response = await apiClient.get<{
      success: boolean;
      user: AdminUser;
    }>('/api/auth/verify');
    return response.data.user;
  } catch {
    adminLogout();
    return null;
  }
}

// Admin Logout
export function adminLogout(): void {
  localStorage.removeItem('hapserv_admin_token');
  localStorage.removeItem('hapserv_admin_user');
}

// Check if user has active token locally
export function getStoredAuthToken(): string | null {
  return localStorage.getItem('hapserv_admin_token');
}

export function getStoredAdminUser(): AdminUser | null {
  const raw = localStorage.getItem('hapserv_admin_user');
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

// ==================== GALLERY APIS ====================

// Helper to construct fully qualified media URL
export function getMediaUrl(url: string): string {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('blob:')) {
    return url;
  }
  if (url.startsWith('/uploads/')) {
    return `${API_BASE_URL}${url}`;
  }
  return url;
}

// Format bytes into readable string
export function formatBytes(bytes?: number): string {
  if (!bytes || bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

// Fetch all gallery items from MongoDB backend (Public)
export async function fetchGalleryItems(params?: {
  category?: string;
  type?: string;
  search?: string;
}): Promise<BackendGalleryItem[]> {
  const response = await apiClient.get<{
    success: boolean;
    count: number;
    data: BackendGalleryItem[];
  }>('/api/gallery', { params });
  return response.data.data;
}

// Fetch single gallery item
export async function fetchGalleryItemById(id: string): Promise<BackendGalleryItem> {
  const response = await apiClient.get<{
    success: boolean;
    data: BackendGalleryItem;
  }>(`/api/gallery/${id}`);
  return response.data.data;
}

// Upload new photo/video with metadata via multipart FormData (Admin Protected)
export async function createGalleryItem(
  formData: FormData,
  onProgress?: (percent: number) => void
): Promise<BackendGalleryItem> {
  const response = await apiClient.post<{
    success: boolean;
    message: string;
    data: BackendGalleryItem;
  }>('/api/gallery', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress: (progressEvent) => {
      if (progressEvent.total && onProgress) {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        onProgress(percentCompleted);
      }
    },
  });
  return response.data.data;
}

// Update existing gallery item (Admin Protected)
export async function updateGalleryItem(
  id: string,
  formData: FormData,
  onProgress?: (percent: number) => void
): Promise<BackendGalleryItem> {
  const response = await apiClient.put<{
    success: boolean;
    message: string;
    data: BackendGalleryItem;
  }>(`/api/gallery/${id}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress: (progressEvent) => {
      if (progressEvent.total && onProgress) {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        onProgress(percentCompleted);
      }
    },
  });
  return response.data.data;
}

// Delete gallery item by ID (Admin Protected)
export async function deleteGalleryItem(id: string): Promise<void> {
  await apiClient.delete(`/api/gallery/${id}`);
}

// Check backend health status
export async function checkBackendHealth(): Promise<{
  status: string;
  database: string;
}> {
  try {
    const response = await apiClient.get<{
      status: string;
      database: string;
    }>('/api/health');
    return response.data;
  } catch {
    return { status: 'offline', database: 'disconnected' };
  }
}
