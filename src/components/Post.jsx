import { useContext } from "react";
import { MdDelete } from "react-icons/md";
import { PostListData } from "../store/post-list-store";

const Post = ({ post }) => {
  const { deletePost } = useContext(PostListData);

  const tagsArray =
    typeof post.tags === "string"
      ? post.tags.split(",").map((tag) => tag.trim())
      : post.tags;

  return (
    <div className="card post-card">
      <div className="card-body position-relative">
        <h5 className="card-title">{post.title}</h5>

        <span
          className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
          onClick={() => deletePost(post.id)}
          style={{ cursor: "pointer" }}
        >
          <MdDelete />
        </span>

        <p className="card-text">{post.body}</p>

        {/* TAGS */}
        <div>
          {post.tags?.map((tag, index) => (
            <span key={index} className="badge text-bg-primary hastag">
              {tag}
            </span>
          ))}
        </div>

        {/* REACTIONS */}
        <div className="reaction">
          👍 {post.reactions?.likes || post.reactions || 0} Likes | 👎{" "}
          {post.reactions?.dislikes || 0} Dislikes
        </div>

        {/* ACTION BUTTONS */}
        <div style={{ marginTop: "10px" }}>
          <button className="btn btn-outline-primary btn-sm me-2">Like</button>

          <button
            className="btn btn-outline-danger btn-sm me-2"
            onClick={() => deletePost(post.id)}
          >
            Delete
          </button>

          <button className="btn btn-outline-secondary btn-sm">Edit</button>
        </div>
      </div>
    </div>
  );
};

export default Post;
