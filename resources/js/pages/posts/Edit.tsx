// resources/js/pages/posts/Edit.tsx
import api from '@/lib/axios';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function Edit() {
    const { id } = useParams();
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        api.get(`/posts/${id}`).then((res) => {
            setTitle(res.data.title);
            setContent(res.data.content);
        });
    }, [id]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.put(`/posts/${id}`, { title, content });
            navigate('/posts');
        } catch (err: any) {
            setError('Failed to update post');
        }
    };

    return (
        <div className="mx-auto mt-20 max-w-sm rounded border p-6">
            <h1 className="mb-4 text-xl font-bold">Edit Post</h1>
            {error && <p className="mb-2 text-red-600">{error}</p>}
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} className="rounded border p-2" />
                <textarea
                    placeholder="Content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="rounded border p-2"
                    rows={4}
                />
                <button type="submit" className="rounded bg-blue-600 p-2 text-white">
                    Update
                </button>
            </form>
        </div>
    );
}
