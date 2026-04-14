import { useEffect, useState } from "react";
import { FaRegComment } from "react-icons/fa";
import { MdDeleteOutline } from "react-icons/md";

function Home() {

  const [posts, setPosts] = useState([]);
  const [activeComment, setActiveComment] = useState(null);
  const [commentText, setCommentText] = useState("");

  useEffect(() => {

    const data = JSON.parse(localStorage.getItem("posts")) || [];
    setPosts(data);

  }, []);

  const addComment = (index) => {

    if (!commentText) return;

    const updatedPosts = [...posts];

    if (!updatedPosts[index].comments) {
      updatedPosts[index].comments = [];
    }

    updatedPosts[index].comments.push(commentText);

    setPosts(updatedPosts);

    localStorage.setItem("posts", JSON.stringify(updatedPosts));

    setCommentText("");
    setActiveComment(null);

  };

  const deleteComment = (postIndex, commentIndex) => {

    const updatedPosts = [...posts];

    updatedPosts[postIndex].comments.splice(commentIndex, 1);

    setPosts(updatedPosts);

    localStorage.setItem("posts", JSON.stringify(updatedPosts));

  };

  const deletePost = (index) => {

    const updatedPosts = [...posts];

    updatedPosts.splice(index, 1);

    setPosts(updatedPosts);

    localStorage.setItem("posts", JSON.stringify(updatedPosts));

  };

  return (

    <div className="max-w-7xl mx-auto px-4 mt-10">
      <h3 className="text-center text-4xl">All Post</h3>
      {/* Grid */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {posts.map((post, index) => (

          <div
            key={index}
            className="bg-white shadow-md rounded-xl p-5"
          >

            <h2 className="text-lg font-semibold">
              {post.title}
            </h2>

            <p className="text-gray-600 mt-2 text-sm">
              {post.description}
            </p>

            {/* Bottom Icons */}

            <div className="flex justify-between items-center mt-4">

              {/* Comment Icon */}

              <button
                onClick={() => setActiveComment(index)}
                className="text-gray-600 text-xl"
              >
                <FaRegComment />
              </button>

              {/* Delete Icon */}

              <button
                onClick={() => deletePost(index)}
                className="text-red-500 text-xl"
              >
                <MdDeleteOutline />
              </button>

            </div>

            {/* Comment Input */}

            {activeComment === index && (

              <div className="mt-3">

                <input
                  type="text"
                  placeholder="Write comment..."
                  className="bg-gray-100 w-full p-2 rounded mb-2"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                />

                <button
                  onClick={() => addComment(index)}
                  className="bg-blue-600 text-white px-4 py-1 rounded"
                >
                  Post
                </button>

              </div>

            )}

            {/* Comment List */}

            <div className="mt-3">

              {post.comments && post.comments.map((c, i) => (

                <div
                  key={i}
                  className="flex justify-between items-center bg-gray-100 p-2 rounded mt-2 text-sm"
                >

                  <span>{c}</span>

                  <button
                    onClick={() => deleteComment(index, i)}
                    className="text-red-500"
                  >
                    <MdDeleteOutline />
                  </button>

                </div>

              ))}

            </div>

          </div>

        ))}

      </div>

    </div>

  )

}

export default Home;