import { createContext, useReducer, useEffect, useState } from "react";

export const PostListData = createContext({
  postList: [],
  addPost: () => {},
  deletePost: () => {},
  editPost: () => {},
  likePost: () => {},
  fetching: false,
});

const PostListReducer = (state, action) => {
  switch (action.type) {
    case "SET_POSTS":
      return action.payload.posts;

    case "ADD_POST":
      return [action.payload.post, ...state];

    case "DELETE_POST":
      return state.filter((post) => post.id !== action.payload.postId);

    case "EDIT_POST":
      return state.map((post) =>
        post.id === action.payload.post.id ? action.payload.post : post,
      );

    case "LIKE_POST":
      return state.map((post) =>
        post.id === action.payload.postId
          ? { ...post, reactions: post.reactions + 1 }
          : post,
      );

    default:
      return state;
  }
};

const PostListProvider = ({ children }) => {
  const [postList, dispatch] = useReducer(PostListReducer, []);
  const [fetching, setFetching] = useState(false);

  // LOAD DATA
  useEffect(() => {
    const savedPosts = JSON.parse(localStorage.getItem("posts"));

    if (savedPosts && savedPosts.length > 0) {
      dispatch({
        type: "SET_POSTS",
        payload: { posts: savedPosts },
      });
      return;
    }

    const controller = new AbortController();
    const signal = controller.signal;

    const fetchPosts = async () => {
      try {
        setFetching(true);

        const res = await fetch("https://dummyjson.com/posts", { signal });
        const data = await res.json();

        const formattedPosts = data.posts.map((post) => ({
          id: post.id,
          title: post.title,
          body: post.body,
          reactions: post.reactions?.likes || 0,
          userId: post.userId,
          tags: post.tags || [],
        }));

        dispatch({
          type: "SET_POSTS",
          payload: { posts: formattedPosts },
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          console.log(error);
        }
      } finally {
        setFetching(false);
      }
    };

    fetchPosts();

    return () => controller.abort();
  }, []);

  // SAVE TO LOCALSTORAGE
  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(postList));
  }, [postList]);

  const addPost = (post) => {
    dispatch({
      type: "ADD_POST",
      payload: { post },
    });
  };

  const deletePost = (postId) => {
    dispatch({
      type: "DELETE_POST",
      payload: { postId },
    });
  };

  const editPost = (post) => {
    dispatch({
      type: "EDIT_POST",
      payload: { post },
    });
  };

  const likePost = (postId) => {
    dispatch({
      type: "LIKE_POST",
      payload: { postId },
    });
  };

  return (
    <PostListData.Provider
      value={{
        postList,
        addPost,
        deletePost,
        editPost,
        likePost,
        fetching,
      }}
    >
      {children}
    </PostListData.Provider>
  );
};

export default PostListProvider;
