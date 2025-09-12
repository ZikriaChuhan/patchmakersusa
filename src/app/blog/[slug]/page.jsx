import Image from 'next/image';
import { notFound } from 'next/navigation';
import Link from 'next/link';

// Static generation with revalidation
export const revalidate = 3600;

async function getPost(slug) {
  const res = await fetch(
    `https://patchmakersusa.com/wp-json/wp/v2/posts?slug=${slug}&_embed`,
    { next: { revalidate: 3600 } }
  );

  if (!res.ok) {
    throw new Error('Failed to fetch post');
  }

  const data = await res.json();
  return data?.[0] || null;
}

export async function generateMetadata({ params }) {
  const post = await getPost(params.slug);

  if (!post) {
    return {
      title: 'Post Not Found - PatchMakers USA',
    };
  }

  const cleanExcerpt = post.excerpt.rendered?.replace(/<[^>]*>/g, '').slice(0, 160);

  return {
    title: `${post.title.rendered} - PatchMakers USA Blog`,
    description: cleanExcerpt,
    openGraph: {
      title: post.title.rendered,
      description: cleanExcerpt,
      images: post._embedded?.['wp:featuredmedia']?.[0]?.source_url 
        ? [post._embedded['wp:featuredmedia'][0].source_url]
        : [],
    },
  };
}

export async function generateStaticParams() {
  const res = await fetch(
    'https://patchmakersusa.com/wp-json/wp/v2/posts?_embed&per_page=20',
    { next: { revalidate: 3600 } }
  );
  
  if (!res.ok) {
    return [];
  }

  const posts = await res.json();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }) {
  const post = await getPost(params.slug);

  if (!post) {
    notFound();
  }

  const featuredImage = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;

  return (
    <article className="py-12 container max-w-4xl mx-auto px-4">
      <Link
        href="/blog"
        className="inline-flex items-center text-[#1f4f97] hover:underline mb-6"
      >
        ← Back to Blog
      </Link>

      <header className="mb-8">
        <h1
          className="text-4xl font-bold text-gray-900 mb-4"
          dangerouslySetInnerHTML={{ __html: post.title.rendered }}
        />
        
        {featuredImage && (
          <div className="relative w-full h-96 mb-6">
            <Image
              src={featuredImage}
              alt={post.title.rendered}
              fill
              className="object-cover rounded-lg"
              priority
            />
          </div>
        )}

        <div className="flex items-center text-sm text-gray-600">
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
        </div>
      </header>

      <div
        className="prose prose-lg max-w-none"
        dangerouslySetInnerHTML={{ __html: post.content.rendered }}
      />

      <footer className="mt-12 pt-8 border-t border-gray-200">
        <Link
          href="/blog"
          className="inline-flex items-center text-[#1f4f97] hover:underline"
        >
          ← View all blog posts
        </Link>
      </footer>
    </article>
  );
}