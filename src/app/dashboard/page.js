'use client';

import { useEffect, useState } from 'react';
import { pb } from '../../lib/pocketbase';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (pb.authStore.isValid) {
      setUser(pb.authStore.model);
    } else {
      router.push('/login');
    }
  }, [router]);

  const handleLogout = () => {
    pb.authStore.clear();
    router.push('/login');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await pb.collection('posts').create({
        title,
        content,
      });
      alert('Artikel berhasil disimpan!');
      setTitle('');
      setContent('');
    } catch (error) {
      alert('Gagal menyimpan artikel');
    }
  };

  if (!user) {
    return <div className="p-10 text-center">Memeriksa akses...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Dashboard Admin</h1>
        <button onClick={handleLogout}>Logout</button>
      </div>

      <p className="mb-6">
        Selamat datang, <b>{user.email}</b>
      </p>

      <h2 className="text-xl font-bold mb-4">Post a Blog</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Judul Artikel"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Konten Artikel"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="6"
          required
        />

        <button type="submit">Simpan</button>
      </form>
    </div>
  );
}
