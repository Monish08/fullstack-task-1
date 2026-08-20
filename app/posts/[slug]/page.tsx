import Link from "next/link";
import posts from "../../../posts.json";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function PostPage({ params }: Props) {
  const { slug } = await params;

  const post = posts.find((post) => post.slug === slug);

  if (!post) {
    return (
      <main>
        <div className="post">
          <h1>Post not found</h1>

          <Link href="/" className="back-link">
            ← Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main>
      <article className="post">
        <Link href="/" className="back-link">
          ← Back to Home
        </Link>

        <h1>{post.title}</h1>

        <p className="post-date">{post.date}</p>

        <hr />

        <div className="post-content">
          <p>{post.content}</p>
        </div>
      </article>
    </main>
  );
}