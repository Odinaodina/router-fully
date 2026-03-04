import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getComments } from "../api";

function Comments() {
  const { postId } = useParams();

  const { data, isLoading } = useQuery({
    queryKey: ["comments", postId],
    queryFn: () => getComments(postId),
  });

  if (isLoading) return <h2>Loading...</h2>;

  return (
    <div>
      <h1>Comments</h1>
      {data.map(comment => (
        <div key={comment.id}>
          <h4>{comment.name}</h4>
          <p>{comment.body}</p>
        </div>
      ))}
    </div>
  );
}

export default Comments;