import { Routes, Route } from "react-router-dom";
import Posts from "./components/Posts";
import Users from "./components/Users";
import Comments from "./components/Comments";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Users />} />
      <Route path="/users/:userId/posts" element={<Posts />} />
      <Route path="/posts/:postId/comments" element={<Comments />} />
    </Routes>
  );
}

export default App;