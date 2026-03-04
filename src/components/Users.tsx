import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../api";
import { Link } from "react-router-dom";

function Users() {
  const { data, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  if (isLoading) return <h2>Loading...</h2>;

  return (
    <div>
      <h1>Users</h1>
      {data.map(user => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <Link to={`/users/${user.id}/posts`}>View Posts</Link>
        </div>
      ))}
    </div>
  );
}

export default Users;