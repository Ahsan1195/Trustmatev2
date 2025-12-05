'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import Link from 'next/link';

export default function BusinessesPage() {
    const [businesses, setBusinesses] = useState<any[]>([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadBusinesses();
    }, [search]);

    const loadBusinesses = async () => {
        setLoading(true);
        try {
            const result = await api.businesses.list({ search });
            setBusinesses(result.items || []);
        } catch (err) {
            console.error('Failed to load businesses', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 py-8">
                <h1 className="text-4xl font-bold text-primary mb-8">Find Businesses</h1>

                <div className="mb-8">
                    <input
                        type="text"
                        placeholder="Search businesses..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full max-w-2xl px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary"
                    />
                </div>

                {loading ? (
                    <div className="text-center py-12">Loading...</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {businesses.map((business) => (
                            <Link
                                key={business.id}
                                href={`/businesses/${business.slug}`}
                                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
                            >
                                <h2 className="text-xl font-bold mb-2">{business.name}</h2>
                                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                                    {business.description || 'No description'}
                                </p>
                                <div className="flex items-center gap-2">
                                    <span className="text-yellow-500">★★★★★</span>
                                    <span className="text-sm text-gray-500">
                                        {business._count?.reviews || 0} reviews
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
