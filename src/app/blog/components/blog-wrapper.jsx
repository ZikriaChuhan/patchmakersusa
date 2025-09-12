'use client';

import { useEffect, useState } from 'react';
import BlogList from './blog-list';
import { useSearchParams } from 'next/navigation';

export default function BlogWrapper() {
  const searchParams = useSearchParams();
  const page = parseInt(searchParams.get('page') || '1', 10);

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/blog?page=${page}`)
      .then((res) => res.json())
      .then((data) => {
        setPosts(data.posts);
        setLoading(false);
      });
  }, [page]);

  return <BlogList posts={posts} loading={loading} />;
}
