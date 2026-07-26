// resources/js/app.tsx
import '../css/app.css';

import { AuthProvider, useAuth } from '@/context/AuthContext';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { initializeTheme } from './hooks/use-appearance';

import { ReactNode } from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import Create from './pages/posts/Create';
import Edit from './pages/posts/Edit';
import Index from './pages/posts/Index';

// import Login from '@/pages/Login';
// import Register from '@/pages/Register';
// import PostCreate from '@/pages/posts/Create';
// import PostEdit from '@/pages/posts/Edit';
// import PostIndex from '@/pages/posts/Index';

function ProtectedRoute({ children }: { children: ReactNode }) {
    const { user, loading } = useAuth();
    if (loading) return <div>Loading...</div>;
    return user ? children : <Navigate to="/login" />;
}

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route
                        path="/posts"
                        element={
                            <ProtectedRoute>
                                <Index />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/posts/create"
                        element={
                            <ProtectedRoute>
                                <Create />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/posts/:id/edit"
                        element={
                            <ProtectedRoute>
                                <Edit />
                            </ProtectedRoute>
                        }
                    />
                    <Route path="/" element={<Navigate to="/posts" />} />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

const root = createRoot(document.getElementById('app')!);
root.render(<App />);

initializeTheme();
