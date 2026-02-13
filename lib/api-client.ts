const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8001'

export interface FetchOptions extends RequestInit {
  token?: string
}

export async function apiFetch(endpoint: string, options: FetchOptions = {}) {
  const { token, ...fetchOptions } = options

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...fetchOptions.headers,
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  } else {
    const storedToken = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null
    if (storedToken) {
      headers['Authorization'] = `Bearer ${storedToken}`
    }
  }

  const url = `${API_URL}${endpoint}`

  try {
    const response = await fetch(url, {
      ...fetchOptions,
      headers,
    })

    if (response.status === 401) {
      // Token expired - could implement refresh logic here
      if (typeof window !== 'undefined') {
        localStorage.removeItem('accessToken')
        localStorage.removeItem('user')
        localStorage.removeItem('refreshToken')
        window.location.href = '/login'
      }
    }

    if (!response.ok) {
      const error = await response.json().catch(() => ({
        message: `HTTP ${response.status}`,
      }))
      throw new Error(error.message || 'API request failed')
    }

    return await response.json()
  } catch (error) {
    console.error(`API Error [${endpoint}]:`, error)
    throw error
  }
}

export const authService = {
  login: (email: string, password: string) =>
    apiFetch('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  register: (data: any) =>
    apiFetch('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  refreshToken: (refreshToken: string) =>
    apiFetch('/api/auth/refresh', {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    }),

  validateToken: (token: string) =>
    apiFetch('/api/auth/validate', {
      method: 'GET',
      token,
    }),
}

export const policyService = {
  getAllPolicies: () => apiFetch('/api/policies'),

  getPolicyById: (id: string) => apiFetch(`/api/policies/${id}`),

  createPolicy: (data: any) =>
    apiFetch('/api/policies', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getRecommendedPolicies: (userProfile: any) =>
    apiFetch('/api/policies/recommend', {
      method: 'POST',
      body: JSON.stringify(userProfile),
    }),

  buyPolicy: (policyId: string, userId: string) =>
    apiFetch('/api/policies/buy', {
      method: 'POST',
      body: JSON.stringify({ policyId, userId }),
    }),

  getUserPolicies: (userId: string) => apiFetch(`/api/policies/user/${userId}`),
}

export const claimService = {
  submitClaim: (data: any) =>
    apiFetch('/api/claims', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getClaimById: (id: string) => apiFetch(`/api/claims/${id}`),

  getUserClaims: (userPolicyId: string) => apiFetch(`/api/claims/user/${userPolicyId}`),

  uploadDocument: (claimId: string, data: any) =>
    apiFetch(`/api/claims/${claimId}/documents`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getClaimsForReview: () => apiFetch('/api/claims/review'),

  updateClaimStatus: (claimId: string, status: string, reviewedBy: string) =>
    apiFetch(`/api/claims/${claimId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status, reviewedBy }),
    }),
}
