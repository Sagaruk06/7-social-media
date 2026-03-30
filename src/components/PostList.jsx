import { useContext } from "react";
import Post from "./Post";
import { PostListData } from "../store/post-list-store";
import WelcomeMessage from "./WelcomeMessage";
import Loader from "./postLoader";

const PostList = () => {
  const { postList = [], fetching } = useContext(PostListData);

  if (fetching) return <Loader />;

  if (!postList || postList.length === 0) {
    return <WelcomeMessage />;
  }

  return (
    <div className="d-flex flex-column align-items-center gap-3">
      {postList
        .filter((post) => post && post.id)
        .map((post) => (
          <Post key={post.id} post={post} />
        ))}
    </div>
  );
};

export default PostList;
