import Image from 'next/image';
import Link from 'next/link';

const BlogSkeleton = () => (
  <div className="p-8 max-w-sm w-full border border-gray-300 rounded-2xl animate-pulse flex flex-col items-center">
    <div className="w-full h-64 bg-gray-300 rounded-xl mb-6"></div>
    <div className="w-4/5 h-5 bg-gray-300 rounded mb-2"></div>
    <div className="w-3/4 h-4 bg-gray-200 rounded mb-1"></div>
    <div className="w-2/4 h-4 bg-gray-200 rounded"></div>
  </div>
);

export default function BlogList({ posts, loading = false }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
        {Array.from({ length: 6 }).map((_, i) => (
          <BlogSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
      {posts.map((post) => (
        <article
          key={post.id}
          className="p-8 max-w-sm border border-indigo-300 rounded-2xl hover:shadow-xl duration-200 hover:shadow-indigo-50 flex flex-col items-center"
        >
          <Link
            href={`/blog/${post.slug}`}
            className="relative w-full h-64"
          >
            <Image
              src={
                post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
                "/assets/images/blog/noimage.webp"
              }
              alt={post.title.rendered || "Blog post image"}
              fill
              className="object-cover rounded-xl shadow border border-[#1f4f97]"
            />
          </Link>
          <div className="mt-8 text-left w-full">
            <Link href={`/blog/${post.slug}`}>
              <h3
                className="font-bold text-lg hover:text-[#1f4f97] transition-colors"
                dangerouslySetInnerHTML={{ __html: post.title.rendered }}
              />
            </Link>
            <div
              className="text-gray-600 text-sm mt-2 line-clamp-3"
              dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
            />
            <Link
              href={`/blog/${post.slug}`}
              className="inline-block mt-4 text-[#1f4f97] hover:underline"
            >
              Read more →
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}