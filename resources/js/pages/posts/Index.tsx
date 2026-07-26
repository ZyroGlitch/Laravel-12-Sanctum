// resources/js/pages/posts/Index.tsx
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/axios';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

interface Post {
    id: number;
    title: string;
    content: string;
    user_id: number;
}

export default function Index() {
    const [posts, setPosts] = useState<Post[]>([]);
    const { user, logout } = useAuth();

    useEffect(() => {
        api.get('/posts').then((res) => setPosts(res.data));
    }, []);

    const handleDelete = async (id: number) => {
        await api.delete(`/posts/${id}`);
        setPosts(posts.filter((p) => p.id !== id));
    };

    return (
        <div className="mx-auto mt-10 max-w-2xl p-6">
            <div className="mb-4 flex items-center justify-between">
                <h1 className="text-2xl font-bold">Posts</h1>
                <div className="flex gap-2">
                    <Link to="/posts/create" className="rounded bg-blue-600 px-3 py-1 text-white">
                        New Post
                    </Link>
                    <button onClick={logout} className="rounded bg-gray-300 px-3 py-1">
                        Logout ({user?.name})
                    </button>
                </div>
            </div>
            {posts.map((post) => (
                <div key={post.id} className="mb-2 rounded border p-4">
                    <h2 className="font-semibold">{post.title}</h2>
                    <p className="text-gray-700">{post.content}</p>
                    <div className="mt-2 flex gap-2">
                        <Link to={`/posts/${post.id}/edit`} className="text-blue-600 underline">
                            Edit
                        </Link>
                        <button onClick={() => handleDelete(post.id)} className="text-red-600 underline">
                            Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}
