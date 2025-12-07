const BASE_URL = 'http://localhost:8080';

class ApiError extends Error {
  constructor(message, status, response) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.response = response;
  }
}

const handleResponse = async (response) => {
  if (!response.ok) {
    const errorText = await response.text().catch(() => 'Unknown error');
    throw new ApiError(
      `API Error: ${response.status} ${response.statusText}`,
      response.status,
      errorText
    );
  }
  
  // Handle empty responses (204 No Content)
  const contentType = response.headers.get('content-type');
  if (!contentType || !contentType.includes('application/json')) {
    return null;
  }
  
  return response.json();
};

const apiClient = {
  async get(endpoint) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  },

  async post(endpoint, data = {}) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  async put(endpoint, data) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  async delete(endpoint) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  },
};

// API Service
export const accidentNotificationApi = {
  // Create a new draft
  async createDraft() {
    const result = await apiClient.post('/api/accident-notifications', {});
    return result.id;
  },

  // Get accident notification by ID
  async get(id) {
    return apiClient.get(`/api/accident-notifications/${id}`);
  },

  // Get summary
  async getSummary(id) {
    return apiClient.get(`/api/accident-notifications/${id}/summary`);
  },

  // Get progress
  async getProgress(id) {
    return apiClient.get(`/api/accident-notifications/${id}/progress`);
  },

  // List all notifications
  async list() {
    return apiClient.get('/api/accident-notifications');
  },

  // Update sections
  async updateInjuredPerson(id, injuredPerson) {
    return apiClient.put(`/api/accident-notifications/${id}/injured-person`, injuredPerson);
  },

  async updateBusinessInfo(id, businessInfo) {
    return apiClient.put(`/api/accident-notifications/${id}/business-info`, businessInfo);
  },

  async updateReporter(id, reporter) {
    return apiClient.put(`/api/accident-notifications/${id}/reporter`, reporter);
  },

  async updateAccidentDetails(id, accidentDetails) {
    return apiClient.put(`/api/accident-notifications/${id}/accident-details`, accidentDetails);
  },

  // Machine (single)
  async updateMachine(id, machine) {
    return apiClient.put(`/api/accident-notifications/${id}/machine`, machine);
  },

  async markMachine(id) {
    return apiClient.post(`/api/accident-notifications/${id}/machine/mark`, {});
  },

  // Witnesses
  async getWitness(id, witnessId) {
    return apiClient.get(`/api/accident-notifications/${id}/witnesses/${witnessId}`);
  },

  async addWitness(id, witness) {
    return apiClient.post(`/api/accident-notifications/${id}/witnesses`, witness);
  },

  async updateWitness(id, witnessId, witness) {
    return apiClient.put(`/api/accident-notifications/${id}/witnesses/${witnessId}`, witness);
  },

  async removeWitness(id, witnessId) {
    return apiClient.delete(`/api/accident-notifications/${id}/witnesses/${witnessId}`);
  },

  async markWitnesses(id) {
    return apiClient.post(`/api/accident-notifications/${id}/witnesses/mark`, {});
  },

  // Delete notification
  async deleteNotification(id) {
    return apiClient.delete(`/api/accident-notifications/${id}`);
  },

  // Submit
  async submit(id) {
    return apiClient.post(`/api/accident-notifications/${id}/submit`, {
      accidentNotificationId: { id }
    });
  },

  // Download PDF
  async downloadPdf(id) {
    const response = await fetch(`${BASE_URL}/api/accident-notification/${id}/pdf`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/pdf',
      },
    });
    
    if (!response.ok) {
      throw new ApiError(
        `Failed to download PDF: ${response.status} ${response.statusText}`,
        response.status
      );
    }
    
    return response.blob();
  },

  // Health check
  async health() {
    return apiClient.get('/api/health');
  },

  // Explanations
  async getExplanations(id) {
    return apiClient.get(`/api/accident-notifications/${id}/explanations`);
  },

  async updateWorkAndCourse(id, data) {
    return apiClient.put(`/api/accident-notifications/${id}/explanations/work-and-course`, data);
  },

  async updateOrganizationAndBhp(id, data) {
    return apiClient.put(`/api/accident-notifications/${id}/explanations/organization-and-bhp`, data);
  },

  async updateStateAndAuthorities(id, data) {
    return apiClient.put(`/api/accident-notifications/${id}/explanations/state-and-authorities`, data);
  },

  async updateMedicalAndSickLeave(id, data) {
    return apiClient.put(`/api/accident-notifications/${id}/explanations/medical-and-sick-leave`, data);
  },
};

export { ApiError };
