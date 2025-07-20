import { useAuth } from '../../hooks/useAuth';
import { Link } from 'react-router-dom';

export function HomePage() {
    const { user, isAuthenticated, logout } = useAuth();

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    return (
        <div className="px-4 py-6 sm:px-0">
            <div className="border-4 border-dashed border-gray-200 rounded-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Welcome to React Rails Protobuf!
                </h2>

                {isAuthenticated ? (
                    <div className="space-y-4">
                        <p className="text-lg text-gray-700">
                            Hello, <span className="font-semibold">{user?.email}</span>!
                        </p>
                        <p className="text-gray-600">
                            You are successfully logged in. This React frontend is connected to your Rails backend.
                        </p>
                        <button
                            onClick={handleLogout}
                            className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
                        >
                            Logout
                        </button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <p className="text-lg text-gray-700">
                            Please sign in to access your account.
                        </p>
                        <div className="space-x-4">
                            <Link
                                to="/login"
                                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded inline-block"
                            >
                                Sign In
                            </Link>
                            <Link
                                to="/signup"
                                className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded inline-block"
                            >
                                Sign Up
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
