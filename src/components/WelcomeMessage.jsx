import { useContext } from "react";
import { PostListData } from "../store/post-list-store";

const WelcomeMessage = () => {
  const { fetching } = useContext(PostListData);

  return (
    <div className="welcome-message text-center mt-5">
      {fetching ? (
        <h4>Loading posts...</h4>
      ) : (
        <>
          <h2>No Posts Available</h2>
          <p>Create a new post to get started</p>
        </>
      )}
    </div>
  );
};

export default WelcomeMessage;
