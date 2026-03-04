import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getPosts } from "../api";

function Posts() {
  const { userId } = useParams();

  const { data, isLoading } = useQuery({
    queryKey: ["posts", userId],
    queryFn: () => getPosts(userId),
  });

  if (isLoading) return <h2>Loading...</h2>;

  return (
    <div>
      <h1>Posts</h1>
      {data.map(post => (
        <div key={post.id}>
          <h3>{post.title}</h3>
          <Link to={`/posts/${post.id}/comments`}>
            View Comments
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Posts;