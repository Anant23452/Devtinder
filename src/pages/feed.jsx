import axios from "../utils/api";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "../utils/constant";
import { addFeed, removeUserFromFeed } from "../utils/feedSlice";
import Card from "../components/Card"; // 👈 Import the Card component!

function Feed() {
  // 1. useSelector: Reads the "feed" array from our central Redux store (appStore)
  const feed = useSelector((store) => store.feed);

  // 2. useDispatch: Gives us the dispatch function to send actions into Redux
  const dispatch = useDispatch();

  useEffect(() => {
    if (feed) return;
    const controller = new AbortController();
    axios.get(`${BASE_URL}/feed`, { signal: controller.signal })
      .then((res) => { if (!controller.signal.aborted) dispatch(addFeed(res.data?.data || [])); })
      .catch(() => { if (!controller.signal.aborted) console.error("Unable to load the feed."); });
    return () => controller.abort();
  }, [dispatch, feed]);

  // 5. handleSendRequest: Sends an "interested" or "ignored" connection request to the backend
  const handleSendRequest = async (status, toUserId) => {
    try {
      await axios.post(
        `${BASE_URL}/request/send/${status}/${toUserId}`,
        {},
        { withCredentials: true }
      );

      // Once sent, remove that user from our Redux feed so the next card appears!
      dispatch(removeUserFromFeed(toUserId));
    } catch {
      console.error("Failed to send the connection request. Please try again.");
    }
  };

  // LOADING STATE: If feed is null, data is still being fetched from the server
  if (feed === null) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  // EMPTY STATE: If there are no users left in the feed to swipe on
  if (feed.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-6">
        <div className="text-6xl mb-4">🚀</div>
        <h2 className="text-2xl font-bold mb-2">No New Developers Found!</h2>
        <p className="text-base-content/70 max-w-sm">
          You've explored all available developers for now. Check back soon for new profiles!
        </p>
      </div>
    );
  }

  // ACTIVE CARD: Get the top developer from the feed array (Tinder-style card)
  const currentDeveloper = feed[0];

  return (
    <Card
      currentDeveloper={currentDeveloper}
      handleSendRequest={handleSendRequest}
    />
  );
}

export default Feed;
