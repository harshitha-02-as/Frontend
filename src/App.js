import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import News from "./News";
import Post from "./Post";

function App() {
  return (
    <BrowserRouter>

      <div>

        <Link to="/">News</Link> 


        <Link to="/post">    Post</Link>

        <hr />

      </div>

      <Routes>

        <Route path="/" element={<News />} />

        <Route path="/post" element={<Post />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;