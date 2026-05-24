import { Routes, Route } from "react-router-dom";
import PostDetail from "./pages/posts/post-detail";
import Dashboard from "./pages/dashboard";
import Posts from "./pages/posts";

import Following from "./pages/following";
import About from "./pages/about";
import Podcast from "./pages/podcast";
import Delete from "./components/ui/delete";

export default function App(){

  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/posts/:postId" element={<PostDetail />} />
      <Route path="/new-posts" element={<Posts />} />

      <Route path="/following" element={<Following />} />
      <Route path="/about" element={<About />} />
      <Route path="/podcast" element={<Podcast />} />
    </Routes>

  )
}
