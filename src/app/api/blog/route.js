export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1", 10);
  const perPage = 6;

  try {
    const response = await fetch(
      `https://patchmakersusa.com/wp-json/wp/v2/posts?_embed&per_page=${perPage}&page=${page}`,
      { next: { revalidate: 3600 } } // Revalidate every hour
    );

    if (!response.ok) {
      return Response.json(
        { error: "Failed to fetch from WordPress" },
        { status: response.status }
      );
    }

    const data = await response.json();
    const totalPages = parseInt(response.headers.get("X-WP-TotalPages") || "1");

    return Response.json(
      { 
        posts: data, 
        totalPages,
        currentPage: page,
        hasNext: page < totalPages,
        hasPrev: page > 1
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Fetch error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}