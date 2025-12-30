'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { pb } from '../../../lib/pocketbase';

export default function DetailBlog() {
  const params = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPost() {
      try {
        const record = await pb
          .collection('posts')
          .getOne(params.id);
        setPost(record);
      } catch (error) {
        setPost(null);
      } finally {
        setLoading(false);
      }
    }

    fetchPost();
  }, [params.id]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto p-10 text-center">
        Memuat artikel...
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto p-10 text-center">
        <h1 className="text-2xl font-bold text-red-600">
          Artikel tidak ditemukan
        </h1>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-10">
      <h1 className="text-3xl font-bold mb-6">
        {post.title}
      </h1>

      <div
        className="text-gray-700 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </div>
  );
}