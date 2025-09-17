import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

const StoryPage = () => {
  const { id } = useParams();
  const [story, setStory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStory = async () => {
      try {
        const res = await axios.get(
          `https://mxpertztestapi.onrender.com/api/sciencefiction/${id}`
        );
        setStory(res.data);
      } catch (err) {
        setError("Failed to fetch story. Please try again later.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStory();
  }, [id]);

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#fff",
          fontSize: "1.5rem",
        }}
      >
        Loading...
      </div>
    );
  }

  if (error || !story) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "red",
          fontSize: "1.2rem",
        }}
      >
        {error}
      </div>
    );
  }

  const images = typeof story.Image === "string" ? story.Image.split(",") : [];
  const imagekitBaseUrl = "https://ik.imagekit.io/dev24/";

  return (
    <div style={{ padding: "20px", background: "#0b0b23", minHeight: "100vh" }}>
      {/* Navbar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "linear-gradient(90deg, #1c1b3f, #2d2c5c)",
          padding: "15px 30px",
          borderRadius: "15px",
          marginBottom: "30px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <img
            src="https://i.ibb.co/6gG4B4g/logo.png"
            alt="BrainyLingo Logo"
            style={{ height: "40px", marginRight: "10px" }}
          />
          <h2 style={{ margin: 0, color: "#fff" }}>BrainyLingo</h2>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "25px" }}>
          <Link
            to="/"
            style={{
              color: "#fff",
              textDecoration: "none",
              fontSize: "1.1rem",
            }}
          >
            Home
          </Link>
          <a href="#" style={{ color: "#fff", textDecoration: "none" }}>
            Leaderboard
          </a>
          <a href="#" style={{ color: "#fff", textDecoration: "none" }}>
            Daily Quiz
          </a>
          <a href="#" style={{ color: "#fff", textDecoration: "none" }}>
            Genre
          </a>
          <button
            style={{
              background: "linear-gradient(90deg, #6a40ef, #8d40ef)",
              border: "none",
              borderRadius: "20px",
              padding: "10px 20px",
              color: "#fff",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "0.3s",
            }}
          >
            Sign Out
          </button>
        </div>
      </nav>

      {/* Story Title */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <h1
          style={{
            fontSize: "3rem",
            color: "#f2f2f2",
            textShadow: "2px 2px 6px rgba(0,0,0,0.6)",
          }}
        >
          {story.Title}
        </h1>
      </div>

      {/* Action Buttons */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          margin: "30px 0",
        }}
      >
        {[
          { label: "Word Explorer", color: "#4a90e2" },
          { label: "Story Adventure", color: "#f2c94c" },
          { label: "Brain Quest", color: "#7ed321" },
        ].map((btn, i) => (
          <button
            key={i}
            style={{
              padding: "12px 24px",
              borderRadius: "30px",
              border: `2px solid ${btn.color}`,
              background: "none",
              color: btn.color,
              fontWeight: "bold",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseEnter={(e) => (e.target.style.background = btn.color)}
            onMouseLeave={(e) => (e.target.style.background = "none")}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Main Story Content */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "40px",
        }}
      >
        <div
          style={{
            background: "#1c1b3f",
            borderRadius: "20px",
            padding: "30px",
            width: "90%",
            maxWidth: "1200px",
            display: "flex",
            gap: "30px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
          }}
        >
          {/* Left Content */}
          <div
            style={{
              flex: "1",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <div
              style={{
                background: "#0c0b29",
                borderRadius: "12px",
                padding: "20px",
                border: "1px solid #333",
              }}
            >
              <img
                src="/selected.jpg"
                alt={story.Title}
                style={{
                  width: "100%",
                  height: "250px",
                  objectFit: "cover",
                  borderRadius: "10px",
                }}
              />
            </div>
            <div
              style={{
                background: "#0c0b29",
                borderRadius: "12px",
                padding: "20px",
                border: "1px solid #333",
                color: "#ccc",
                fontSize: "1rem",
              }}
            >
              <p>
                Selected Story:{" "}
                <span style={{ color: "#04befe", fontWeight: "bold" }}>
                  {story.Keywords}
                </span>
              </p>
              <p>
                Chuni gayi kahani:{" "}
                <span style={{ color: "#04befe", fontWeight: "bold" }}>
                  {story.Keywords}
                </span>
              </p>
            </div>
          </div>

          {/* Right Images Grid */}
          <div
            style={{
              flex: "1",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
              gap: "15px",
            }}
          >
            {images.map((img, index) => (
              <img
                key={index}
                src={`${imagekitBaseUrl}${encodeURIComponent(img)}`}
                alt={`Story visual ${index + 1}`}
                style={{
                  width: "100%",
                  height: "120px",
                  objectFit: "cover",
                  borderRadius: "10px",
                  transition: "transform 0.3s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.05)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoryPage;
