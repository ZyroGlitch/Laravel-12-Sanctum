// resources/js/pages/Register.tsx
import { useAuth } from '@/context/AuthContext';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    const [error, setError] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        try {
            await register(name, email, password, passwordConfirmation);
            navigate('/posts');
        } catch (err: any) {
            const errors = err.response?.data?.errors;
            setError(errors ? Object.values(errors).flat().join(', ') : 'Registration failed');
        }
    };

    return (
        <div className="mx-auto mt-20 max-w-sm rounded border p-6">
            <h1 className="mb-4 text-xl font-bold">Register</h1>
            {error && <p className="mb-2 text-red-600">{error}</p>}
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} className="rounded border p-2" />
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="rounded border p-2" />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="rounded border p-2"
                />
                <input
                    type="password"
                    placeholder="Confirm password"
                    value={passwordConfirmation}
                    onChange={(e) => setPasswordConfirmation(e.target.value)}
                    className="rounded border p-2"
                />
                <button type="submit" className="rounded bg-blue-600 p-2 text-white">
                    Register
                </button>
            </form>
            <p className="mt-3 text-sm">
                Have an account?{' '}
                <Link to="/login" className="text-blue-600">
                    Login
                </Link>
            </p>
        </div>
    );
}
