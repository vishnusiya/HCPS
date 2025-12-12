import { useState, useCallback } from 'react';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

export const useFetch = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const request = useCallback(async (endpoint, options = {}) => {
    setLoading(true);
    setError(null);

    const url = `${API_BASE_URL}${endpoint}`;
    
    // Add authorization header if token exists
    const token = localStorage.getItem('token');
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          // Unauthorized - clear token and redirect
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
          throw new Error('Session expired. Please login again.');
        }
        throw new Error(data.message || 'Something went wrong');
      }

      return { data, response };
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const get = useCallback((endpoint, options = {}) => {
    return request(endpoint, { ...options, method: 'GET' });
  }, [request]);

  const post = useCallback((endpoint, body, options = {}) => {
    return request(endpoint, {
      ...options,
      method: 'POST',
      body: JSON.stringify(body),
    });
  }, [request]);

  const put = useCallback((endpoint, body, options = {}) => {
    return request(endpoint, {
      ...options,
      method: 'PUT',
      body: JSON.stringify(body),
    });
  }, [request]);

  const patch = useCallback((endpoint, body, options = {}) => {
    return request(endpoint, {
      ...options,
      method: 'PATCH',
      body: JSON.stringify(body),
    });
  }, [request]);

  const del = useCallback((endpoint, options = {}) => {
    return request(endpoint, { ...options, method: 'DELETE' });
  }, [request]);

  return {
    loading,
    error,
    request,
    get,
    post,
    put,
    patch,
    delete: del,
  };
};

// Custom hook for API calls with auto-loading
export const useApi = () => {
  const { get, post, put, patch, del, loading, error } = useFetch();

  const login = async (email, password, role) => {
    const { data } = await post('/accounts/login/', { email, password, role });
    return data;
  };

  const registerPatient = async (userData) => {
    const { data } = await post('/accounts/register/patient/', userData);
    return data;
  };

  const getProfile = async () => {
    const { data } = await get('/accounts/profile/');
    return data;
  };

  const updateProfile = async (userData) => {
    const { data } = await put('/accounts/profile/', userData);
    return data;
  };

  const getAppointments = async () => {
    const { data } = await get('/appointments/');
    return data;
  };

  const createAppointment = async (appointmentData) => {
    const { data } = await post('/appointments/', appointmentData);
    return data;
  };

  const getDoctors = async () => {
    const { data } = await get('/doctors/');
    return data;
  };

  const getPatients = async () => {
    const { data } = await get('/patients/');
    return data;
  };

  const getMedicalRecords = async () => {
    const { data } = await get('/medical-records/');
    return data;
  };

  const getOrganDonors = async () => {
    const { data } = await get('/organ-donors/');
    return data;
  };

  return {
    loading,
    error,
    login,
    registerPatient,
    getProfile,
    updateProfile,
    getAppointments,
    createAppointment,
    getDoctors,
    getPatients,
    getMedicalRecords,
    getOrganDonors,
    get,
    post,
    put,
    patch,
    delete: del,
  };
};