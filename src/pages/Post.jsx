import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreatePost() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {

    e.preventDefault();

    const oldPosts = JSON.parse(localStorage.getItem("posts")) || [];

    const newPost = {
      title,
      description
    }

    const updatedPosts = [newPost, ...oldPosts];

    localStorage.setItem("posts", JSON.stringify(updatedPosts));

    navigate("/");

  }

  return (

    <div className="flex justify-center mt-10">

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow p-6 w-96 rounded">

        <h2 className="text-xl font-bold mb-4">
          Create Post
        </h2>

        <input
          type="text"
          placeholder="Post Title"
          className="border p-2 w-full mb-3"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Write your post"
          className="border p-2 w-full mb-3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button className="bg-blue-600 text-white w-full py-2 rounded">
          Post
        </button>

      </form>

    </div>

  )

}

export default CreatePost;