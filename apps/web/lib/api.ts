const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const api = {
    async request(endpoint: string, options: RequestInit = {}) {
        const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

        const headers: HeadersInit = {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
            ...options.headers,
        };

        const response = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            headers,
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.statusText}`);
        }

        return response.json();
    },

    auth: {
        login: (email: string, password: string) =>
            api.request('/auth/login', {
                method: 'POST',
                body: JSON.stringify({ email, password }),
            }),
        register: (email: string, password: string, name?: string) =>
            api.request('/auth/register', {
                method: 'POST',
                body: JSON.stringify({ email, password, name }),
            }),
        getProfile: () => api.request('/auth/profile'),
    },

    businesses: {
        list: (params: { search?: string; category?: string; page?: number }) => {
            const query = new URLSearchParams(params as any).toString();
            return api.request(`/businesses?${query}`);
        },
        get: (slug: string) => api.request(`/businesses/${slug}`),
        create: (data: any) =>
            api.request('/businesses', {
                method: 'POST',
                body: JSON.stringify(data),
            }),
    },

    reviews: {
        listByBusiness: (businessId: string, page?: number) =>
            api.request(`/reviews/business/${businessId}?page=${page || 1}`),
        create: (data: any) =>
            api.request('/reviews', {
                method: 'POST',
                body: JSON.stringify(data),
            }),
    },
};
