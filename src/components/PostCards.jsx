function PostCard({ post }) {
  return (
    <div style={{ background: "#fff", padding: "16px", borderRadius: "12px", marginBottom: "12px", border: "1px solid #eee" }}>
      <h3>{post.title}</h3>
      <p>{post.content}</p>
      <small>By {post.author} • {new Date(post.createdAt).toLocaleString()}</small>
      <Comments postId={post.id} />
    </div>
  );
}