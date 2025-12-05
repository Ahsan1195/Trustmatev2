import Link from 'next/link';

export default function Home() {
    return (
        <main className="min-h-screen">
            <nav className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                    <Link href="/" className="text-2xl font-bold text-primary">
                        Trustmate
                    </Link>
                    <div className="flex gap-4">
                        <Link href="/businesses" className="text-gray-700 hover:text-primary">
                            Businesses
                        </Link>
                        <Link href="/login" className="text-gray-700 hover:text-primary">
                            Sign In
                        </Link>
                        <Link
                            href="/register"
                            className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-opacity-90"
                        >
                            Sign Up
                        </Link>
                    </div>
                </div>
            </nav>

            <div className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center p-24 bg-gradient-to-b from-white to-gray-50">
                <h1 className="text-6xl font-bold text-primary mb-6">Welcome to Trustmate</h1>
                <p className="text-xl text-gray-600 mb-8 text-center max-w-2xl">
                    Discover trusted businesses and share your experiences with our community
                </p>
                <div className="flex gap-4">
                    <Link
                        href="/businesses"
                        className="bg-primary text-white px-8 py-3 rounded-lg text-lg hover:bg-opacity-90 transition"
                    >
                        Explore Businesses
                    </Link>
                    <Link
                        href="/register"
                        className="border-2 border-primary text-primary px-8 py-3 rounded-lg text-lg hover:bg-primary hover:text-white transition"
                    >
                        Get Started
                    </Link>
                </div>
            </div>
        </main>
    );
}
