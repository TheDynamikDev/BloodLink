const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class ApiService {
  // Store token in localStorage
  setToken(token) {
    localStorage.setItem('token', token);
  }

  // Get token from localStorage
  getToken() {
    return localStorage.getItem('token');
  }

  // Remove token from localStorage
  removeToken() {
    localStorage.removeItem('token');
  }

  // Generic request method
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const token = this.getToken();

    const defaultHeaders = {
      'Content-Type': 'application/json',
    };

    // Add authorization header if token exists
    if (token) {
      defaultHeaders.Authorization = `Bearer ${token}`;
    }

    const config = {
      headers: defaultHeaders,
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      // Handle token expiration
      if (response.status === 401 && data.message === 'Token expired.') {
        this.removeToken();
        window.location.href = '/signin';
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || 'Request failed');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Authentication endpoints
  async registerDonor(donorData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(donorData),
    });
  }

  async login(email, password) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    
    // Store token on successful login
    if (response.success && response.data.token) {
      this.setToken(response.data.token);
    }
    
    return response;
  }

  async getCurrentDonor() {
    return this.request('/auth/me');
  }

  // Donor endpoints
  async getDonors(filters = {}) {
    const params = new URLSearchParams(filters).toString();
    return this.request(`/donors${params ? `?${params}` : ''}`);
  }

  async searchDonors(searchParams) {
    const params = new URLSearchParams(searchParams).toString();
    return this.request(`/donors/search${params ? `?${params}` : ''}`);
  }

  async getBloodGroups() {
    return this.request('/donors/blood-groups');
  }

  async getCities() {
    return this.request('/donors/cities');
  }

  async getDonorById(id) {
    return this.request(`/donors/${id}`);
  }

  async updateDonorProfile(updateData) {
    return this.request('/donors/profile', {
      method: 'PUT',
      body: JSON.stringify(updateData),
    });
  }

  async deleteDonorAccount() {
    return this.request('/donors/account', {
      method: 'DELETE',
    });
  }

  // Health check
  async healthCheck() {
    return this.request('/health');
  }
}

// Create and export a singleton instance
const apiService = new ApiService();
export default apiService;
