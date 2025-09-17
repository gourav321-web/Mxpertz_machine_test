import React, { useEffect, useState } from 'react';
import axios from 'axios';
import StoryCard from '../components/StoryCard.jsx';
import { Link } from 'react-router-dom';

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [stories, setStories] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const storiesPerPage = 8;

  // ✅ Images from public folder
  const localImages = [
    "/image1.jpg",
    "/image2.jpg",
    "/image3.jpg",
    "/image4.jpg"
  ];

  useEffect(() => {
    const fetchStories = async () => {
      try {
        const res = await axios.get('https://mxpertztestapi.onrender.com/api/sciencefiction');
        setStories(res.data);
      } catch (error) {
        console.error("Error fetching stories:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStories();
  }, []);

  const indexOfLastStory = currentPage * storiesPerPage;
  const indexOfFirstStory = indexOfLastStory - storiesPerPage;
  const currentStories = stories.slice(indexOfFirstStory, indexOfLastStory);
  const totalPages = Math.ceil(stories.length / storiesPerPage);

  const handlePrevClick = () => setCurrentPage(prev => Math.max(prev - 1, 1));
  const handleNextClick = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));

  return (
    <div style={{ padding: '20px' }}>
      {/* Navbar */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#1c1b3f', padding: '15px 30px', borderRadius: '15px', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <img src="https://i.ibb.co/6gG4B4g/logo.png" alt="BrainyLingo Logo" style={{ height: '40px', marginRight: '10px' }} />
          <h2 style={{ margin: 0, color:"#fff" }}>BrainyLingo</h2>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
          <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontSize: '1.1rem' }}>Home</Link>
          <a href="#" style={{ color: '#fff', textDecoration: 'none', fontSize: '1.1rem' }}>Leaderboard</a>
          <a href="#" style={{ color: '#fff', textDecoration: 'none', fontSize: '1.1rem' }}>Daily Quiz</a>
          <a href="#" style={{ color: '#fff', textDecoration: 'none', fontSize: '1.1rem' }}>Genre</a>
          <button style={{ background: 'linear-gradient(90deg, #6a40ef, #8d40ef)', border: 'none', borderRadius: '20px', padding: '10px 20px', color: '#fff', fontWeight: 'bold', cursor: 'pointer' }}>Sign Out</button>
        </div>
      </nav>

          {/* Hero Section */}
      <div style={{ 
        position: "relative",
        textAlign: "center",
        borderRadius: "20px",
        overflow: "hidden",
        marginBottom: "40px",
        boxShadow: "0 10px 20px rgba(0,0,0,0.5)"
      }}>
        {/* Background Image */}
        <div style={{
          backgroundImage: 'url("https://i.ibb.co/hLqj63s/background.png")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "brightness(0.7)",
          height: "350px"
        }}></div>

        {/* Gradient Overlay */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(135deg, rgba(106,64,239,0.7), rgba(141,64,239,0.7))"
        }}></div>

        {/* Text */}
        <div style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "20px"
        }}>
          <h1 style={{
            fontSize: "3rem",
            margin: 0,
            color: "#fff",
            textShadow: "2px 2px 6px rgba(0,0,0,0.7)"
          }}>
            <span style={{color:'#ffd369'}}>The Lost City of</span> Future Earth
          </h1>
          <p style={{
            color: "#eee",
            marginTop: "15px",
            fontSize: "1.2rem",
            maxWidth: "600px"
          }}>
            Embark on a journey to uncover mysteries of the forgotten world.
          </p>
        </div>
      </div>


      {/* Story Cards Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '30px',
          padding: '0 50px',
        }}
      >
        {
          loading ? (
            <div style={{
              gridColumn: "1 / -1",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "200px"
            }}>
              <h2 style={{ color: "#fff" }}>Loading...</h2>
            </div>
          ) : (
            currentStories.map((story, index) => (
              <StoryCard 
                key={story._id} 
                story={story} 
                image={localImages[index % localImages.length]} // ✅ Round robin
              />
            ))
          )
        }
      </div>

      {/* Pagination */}
      {!loading && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '40px' }}>
          <button
            onClick={handlePrevClick}
            disabled={currentPage === 1}
            style={{
              background: 'none',
              border: 'none',
              color: '#fff',
              fontSize: '1.2rem',
              cursor: 'pointer',
              marginRight: '20px',
            }}
          >
            &lt; Previous
          </button>
          <button
            onClick={handleNextClick}
            disabled={currentPage === totalPages}
            style={{
              background: 'none',
              border: 'none',
              color: '#fff',
              fontSize: '1.2rem',
              cursor: 'pointer',
              marginLeft: '20px',
            }}
          >
            Next &gt;
          </button>
        </div>
      )}
    </div>
  );
};

export default Home;
