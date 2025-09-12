import PageTitle from '../components/page-title';
import BlogWrapper from './components/blog-wrapper';
import Pagination from './components/pagination';

export const revalidate = 3600; // Static page revalidates after 1 hour

//  API call from route.js (runs on server during build or revalidation)
async function getBlogPosts(page = 1) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BLOG_API_URL}/api/blog?page=${page}`,
    { next: { revalidate: 3600 } }
  );

  if (!res.ok) {
    throw new Error('Failed to fetch blog posts');
  }

  return res.json();
}

//  Pre-render first 3 pages statically
export async function generateStaticParams() {
  const initialPages = [1, 2, 3];

  return initialPages.map((page) => ({
    page: page.toString(),
  }));
}

export default async function BlogPage(props) {
  const awaitedSearchParams = await props.searchParams;
  const currentPage = parseInt(awaitedSearchParams?.page || "1", 10);

  const { totalPages, hasNext, hasPrev } = await getBlogPosts(currentPage);

  return (
    <>
      <PageTitle
        title="Blog"
        description="The humble beginnings that made PatchMakers USA a globally trusted custom patches brand"
      />

      <section className="py-12">
        <div className="container text-center">
          {/*  BlogWrapper is a client component that handles loading skeletons */}
          <BlogWrapper />

          {/*  Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            hasNext={hasNext}
            hasPrev={hasPrev}
          />
        </div>
      </section>
    </>
  );
}
