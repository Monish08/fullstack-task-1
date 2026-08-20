import Link from "next/link";
import posts from "../posts.json";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <h1>My Blog</h1>
      </section>
      <section>
        <div className="posts-header">
          <h2>Latest Posts</h2>
        </div>
        <ul className="post-list">
          {posts.map((post) => (
            <li className="post-card" key={post.slug}>
              <Link href={`/posts/${post.slug}`}>
                {post.title}
              </Link>

              <p>{post.date}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}