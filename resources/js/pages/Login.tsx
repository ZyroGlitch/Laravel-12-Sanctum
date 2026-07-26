// resources/js/pages/Login.tsx
import { useAuth } from '@/context/AuthContext';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        try {
            await login(email, password);
            navigate('/posts');
        } catch (err: any) {
            setError(err.response?.data?.error || 'Login failed');
        }
    };

    return (
        <div className="mx-auto mt-20 max-w-sm rounded border p-6">
            <h1 className="mb-4 text-xl font-bold">Login</h1>
            {error && <p className="mb-2 text-red-600">{error}</p>}
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="rounded border p-2" />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="rounded border p-2"
                />
                <button type="submit" className="rounded bg-blue-600 p-2 text-white">
                    Log in
                </button>
            </form>
            <p className="mt-3 text-sm">
                No account?{' '}
                <Link to="/register" className="text-blue-600">
                    Register
                </Link>
            </p>
        </div>
    );
}
