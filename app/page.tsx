"use client";

import { useState } from "react";

export default function Home() {
  const [token, setToken] = useState("");
  const [postId, setPostId] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/meta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, postId }),
      });

      const data = await res.json();
      if (data.error) setError(data.error);
      else setResult(data);
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const renderResult = () => {
    if (!result) return null;

    // -------- SINGLE POST --------
    if (result.id) {
      return (
        <div className="border p-4 rounded-lg bg-gray-50 shadow-sm">
          <h3 className="text-lg font-semibold">Post ID: {result.id}</h3>
          <p className="text-sm">
            <strong>Created:</strong> {result.created_time}
          </p>

          {result.message && (
            <p className="mt-2 text-sm">
              <strong>Message:</strong> {result.message}
            </p>
          )}

          {result.reactions && (
            <p className="mt-2 text-sm">
              <strong>Total Reactions:</strong>{" "}
              {result.reactions.summary.total_count}
            </p>
          )}

          {result.comments && (
            <p className="mt-1 text-sm">
              <strong>Total Comments:</strong>{" "}
              {result.comments.summary.total_count}
            </p>
          )}
        </div>
      );
    }

    // -------- MULTIPLE POSTS --------
    if (result.data) {
      return result.data.map((post: any) => (
        <div
          key={post.id}
          className="border p-4 rounded-lg bg-gray-50 shadow-sm mb-3"
        >
          <h3 className="text-lg font-semibold">Post ID: {post.id}</h3>
          <p className="text-sm">
            <strong>Created:</strong> {post.created_time}
          </p>
          {post.message && (
            <p className="mt-2 text-sm">
              <strong>Message:</strong> {post.message}
            </p>
          )}
        </div>
      ));
    }

    return null;
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
        Facebook Post Api By Zeshan Shafiq
      </h1>

      {/* Input Fields */}
      <input
        type="text"
        placeholder="Enter Meta User Access Token"
        value={token}
        onChange={(e) => setToken(e.target.value)}
        className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <input
        type="text"
        placeholder="Optional: Enter Post ID"
        value={postId}
        onChange={(e) => setPostId(e.target.value)}
        className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Button */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-blue-300 transition"
      >
        {loading ? "Loading..." : "Fetch Data"}
      </button>

      {/* Error */}
      {error && <p className="text-red-600 mt-3">{error}</p>}

      {/* Results */}
      <div className="mt-6">{renderResult()}</div>
    </div>
  );
}
