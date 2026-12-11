import axios from 'axios';

const BASE_URL = 'http://localhost:8000';

export const apiClient = axios.create({
  baseURL: BASE_URL,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/auth';
    }
    return Promise.reject(error);
  }
);

// Auth API helper functions
export const authApi = {
  login: async (data: any) => {
    const response = await apiClient.post('/auth/login', data);
    return response.data;
  },
  signup: async (data: any) => {
    const response = await apiClient.post('/auth/signup', data);
    return response.data;
  },
  getPasskeyRegisterOptions: async () => {
    const response = await apiClient.get('/auth/passkey/register/options');
    return response.data;
  },
  verifyPasskeyRegistration: async (data: any) => {
    const response = await apiClient.post('/auth/passkey/register/verify', data);
    return response.data;
  },
  getPasskeyLoginOptions: async (email: string) => {
    const response = await apiClient.get(`/auth/passkey/login/options?email=${encodeURIComponent(email)}`);
    return response.data;
  },
  verifyPasskeyLogin: async (email: string, data: any) => {
    const response = await apiClient.post(`/auth/passkey/login/verify?email=${encodeURIComponent(email)}`, data);
    return response.data;
  }
};

export const usersApi = {
  getMe: async () => {
    const response = await apiClient.get('/users/me');
    return response.data;
  },
  updateMe: async (data: any) => {
    const response = await apiClient.put('/users/me', data);
    return response.data;
  }
};

export const analysisApi = {
  uploadPublic: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await apiClient.post('/analysis/public/upload-file', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },
  finalizePublic: async (data: { upload_id: string, original_name: string, stored_name: string, department: string }) => {
    const response = await apiClient.post(
      `/analysis/public/finalize?upload_id=${data.upload_id}&original_name=${encodeURIComponent(data.original_name)}&stored_name=${data.stored_name}&department=${encodeURIComponent(data.department)}`
    );
    return response.data;
  },
  uploadPrivate: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await apiClient.post('/analysis/private/upload-file', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },
  finalizePrivate: async (data: { upload_id: string, original_name: string, stored_name: string, department: string }) => {
    const response = await apiClient.post(
      `/analysis/private/finalize?upload_id=${data.upload_id}&original_name=${encodeURIComponent(data.original_name)}&stored_name=${data.stored_name}&department=${encodeURIComponent(data.department)}`
    );
    return response.data;
  },
  exportReport: async (mode: 'Public' | 'Private', type: 'excel' | 'pdf' | 'html', analysisId: string) => {
    const baseUrl = mode === 'Private' ? '/analysis/private/report' : '/analysis/report';
    const response = await apiClient.get(`${baseUrl}/${type}/${analysisId}`, {
      responseType: 'blob', // crucial for file downloading
    });
    return response.data;
  }
};

export const issuesApi = {
  reportIssue: async (formData: FormData) => {
    const response = await apiClient.post('/issues/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  }
};

export const subjectsApi = {
  getStats: async () => {
    const response = await apiClient.get('/subjects/stats');
    return response.data;
  },
  getSubjects: async (search?: string, department?: string, semester?: string) => {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (department && department !== 'all') params.append('department', department);
    if (semester && semester !== 'all') params.append('semester', semester);
    
    // Create query string only if params exist
    const queryString = params.toString();
    const url = queryString ? `/subjects/?${queryString}` : '/subjects/';
    
    const response = await apiClient.get(url);
    return response.data;
  },
  createSubject: async (data: any) => {
    const response = await apiClient.post('/subjects/', data);
    return response.data;
  },
  updateSubject: async (code: string, data: any) => {
    const response = await apiClient.put(`/subjects/${code}`, data);
    return response.data;
  },
  deleteSubject: async (code: string) => {
    const response = await apiClient.delete(`/subjects/${code}`);
    return response.data;
  },
  importSubjects: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await apiClient.post('/subjects/import', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  }
};

