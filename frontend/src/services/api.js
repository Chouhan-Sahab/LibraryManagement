const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class ApiService {
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      // Handle non-JSON responses
      let data;
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        const text = await response.text();
        throw new Error(text || `Server error: ${response.status}`);
      }

      if (!response.ok) {
        const errorMessage = data.message || data.error || `HTTP ${response.status}: ${response.statusText}`;
        throw new Error(errorMessage);
      }

      return data;
    } catch (error) {
      // Handle network errors
      if (error instanceof TypeError && error.message === 'Failed to fetch') {
        console.error('Network Error: Backend server is not reachable');
        throw new Error('Cannot connect to backend server. Make sure the backend is running on http://localhost:5000');
      }
      
      // Handle JSON parse errors
      if (error instanceof SyntaxError) {
        console.error('JSON Parse Error:', error);
        throw new Error('Invalid response from server');
      }
      
      // Re-throw other errors with their messages
      console.error('API Error:', error);
      throw error;
    }
  }

  // Book endpoints
  async getAllBooks(status = null, search = null) {
    const params = new URLSearchParams();
    if (status && status !== 'all') params.append('status', status);
    if (search) params.append('search', search);

    const queryString = params.toString();
    const endpoint = `/books${queryString ? `?${queryString}` : ''}`;
    
    const response = await this.request(endpoint);
    return response.data || [];
  }

  async getBookById(id) {
    const response = await this.request(`/books/${id}`);
    return response.data;
  }

  async createBook(bookData) {
    const response = await this.request('/books', {
      method: 'POST',
      body: JSON.stringify(bookData),
    });
    return response.data;
  }

  async updateBook(id, bookData) {
    const response = await this.request(`/books/${id}`, {
      method: 'PUT',
      body: JSON.stringify(bookData),
    });
    return response.data;
  }

  async deleteBook(id) {
    const response = await this.request(`/books/${id}`, {
      method: 'DELETE',
    });
    return response;
  }

  async toggleBookStatus(id) {
    const response = await this.request(`/books/${id}/status`, {
      method: 'PATCH',
    });
    return response.data;
  }
}

export default new ApiService();

