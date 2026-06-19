import { useState } from "react";

import { useNavigate } from "react-router-dom";

function Post() {
  const navigate = useNavigate();

  const [name, setName] = useState("");

  const [imageurl, setImageurl] = useState("");

  const [information, setInformation] = useState("");

  const addNews = async () => {
    await fetch("https://backend-production-26b2.up.railway.app/news", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        name,
        imageurl,
        information,
      }),
    });

    alert("News Posted");

    setName("");

    setImageurl("");

    setInformation("");

    navigate("/");
  };

  return (
    <div>

      <h1>Post News</h1>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />

      <br />

      <input
        type="text"
        placeholder="Image URL"
        value={imageurl}
        onChange={(e) => setImageurl(e.target.value)}
      />

      <br />

      <br />

      <textarea
        placeholder="Information"
        value={information}
        onChange={(e) => setInformation(e.target.value)}
      />

      <br />

      <br />

      <button onClick={addNews}>
        Post
      </button>

    </div>
  );
}

export default Post;