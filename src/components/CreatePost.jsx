import { useContext, useRef } from "react";
import { PostListData } from "../store/post-list-store";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
  const { addPost } = useContext(PostListData);
  const navigate = useNavigate();

  const userIdElement = useRef();
  const postTitleElement = useRef();
  const postBodyElement = useRef();
  const reactionsElement = useRef();
  const tagsElement = useRef();

  const handleSubmit = (event) => {
    event.preventDefault();

    const userId = userIdElement.current.value;
    const postTitle = postTitleElement.current.value;
    const postBody = postBodyElement.current.value;
    const reactions = Number(reactionsElement.current.value) || 0;

    const tags = tagsElement.current.value
      .split(/[ ,]+/)
      .map((tag) => tag.trim())
      .filter((tag) => tag !== "");
    const postData = {
      id: Date.now(),
      title: postTitle,
      body: postBody,
      reactions: {
        likes: reactions,
        dislikes: 0,
      },
      userId: userId,
      tags: tags,
    };

    fetch("https://dummyjson.com/posts/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(postData),
    }).then(() => {
      addPost(postData);
      navigate("/");
    });

    userIdElement.current.value = "";
    postTitleElement.current.value = "";
    postBodyElement.current.value = "";
    reactionsElement.current.value = "";
    tagsElement.current.value = "";
  };

  return (
    <form className="create-post" onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">Enter Your USER ID Here</label>
        <input
          ref={userIdElement}
          className="form-control"
          placeholder="User ID"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Post title</label>
        <input
          ref={postTitleElement}
          className="form-control"
          placeholder="How are you feeling today..."
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Post content</label>
        <textarea
          ref={postBodyElement}
          rows="4"
          className="form-control"
          placeholder="Tell us more about it..."
        />
      </div>

      <div className="mb-3">
        <label className="form-label">No of Reactions</label>
        <input
          ref={reactionsElement}
          className="form-control"
          placeholder="How many people reacted"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Tags</label>
        <input
          ref={tagsElement}
          className="form-control"
          placeholder="Enter tags like: happy, coding, react"
        />
      </div>

      <button type="submit" className="btn btn-primary">
        Post
      </button>
    </form>
  );
};

export default CreatePost;
