'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { useParams } from 'next/navigation';

export default function BusinessProfilePage() {
    const params = useParams();
    const slug = params.slug as string;
    const [business, setBusiness] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (slug) {
            loadBusiness();
        }
    }, [slug]);

    const loadBusiness = async () => {
        try {
            const result = await api.businesses.get(slug);
            setBusiness(result);
        } catch (err) {
            console.error('Failed to load business', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    if (!business) {
        return <div className="min-h-screen flex items-center justify-center">Business not found</div>;
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="bg-white rounded-lg shadow-md p-8 mb-8">
                    <h1 className="text-4xl font-bold text-primary mb-4">{business.name}</h1>
                    <p className="text-gray-600 mb-4">{business.description}</p>

                    {business.website && (
                        <a
                            href={business.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline"
                        >
                            Visit Website →
                        </a>
                    )}
                </div>

                <div className="bg-white rounded-lg shadow-md p-8">
                    <h2 className="text-2xl font-bold mb-6">Reviews</h2>

                    {business.reviews && business.reviews.length > 0 ? (
                        <div className="space-y-6">
                            {business.reviews.map((review: any) => (
                                <div key={review.id} className="border-b pb-6 last:border-0">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white">
                                            {review.user?.name?.[0] || 'U'}
                                        </div>
                                        <div>
                                            <p className="font-medium">{review.user?.name || 'Anonymous'}</p>
                                            <p className="text-sm text-gray-500">
                                                {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                                            </p>
                                        </div>
                                    </div>
                                    {review.title && <h3 className="font-bold mb-1">{review.title}</h3>}
                                    <p className="text-gray-700">{review.body}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500">No reviews yet</p>
                    )}
                </div>
            </div>
        </div>
    );
}
