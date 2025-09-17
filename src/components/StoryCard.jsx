import React from 'react';
import { useNavigate } from 'react-router-dom';

const StoryCard = ({ story, image }) => {
  const navigate = useNavigate();

  const getStatusGradient = (status) => {
    switch (status) {
      case 'New':
        return 'linear-gradient(90deg, #3d886f, #4ce472)';
      case 'In Progress':
        return 'linear-gradient(90deg, #f2c94c, #e99400)';
      case 'Completed':
        return 'linear-gradient(90deg, #4481eb, #04befe)';
      default:
        return 'none';
    }
  };

  return (
    <div
      onClick={() => navigate(`/story/${story._id}`)}
      style={{
        cursor: 'pointer',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 8px 16px rgba(0,0,0,0.5)',
        transition: 'transform 0.3s ease-in-out',
        background: '#1a193b',
        border: '1px solid #333',
      }}
      onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
      onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
    >
      {/* ✅ Public image path use karna */}
      <img 
        src={image} 
        alt={story.Title} 
        style={{ width: '100%', height: '200px', objectFit: 'cover' }} 
      />
      <div style={{ padding: '15px' }}>
        <h3 style={{ margin: '0 0 10px', fontSize: '1.2rem', color: '#fff' }}>
          {story.Title}
        </h3>
        <div
          style={{
            background: getStatusGradient(story.status),
            color: '#fff',
            borderRadius: '5px',
            padding: '5px 10px',
            fontSize: '0.8rem',
            width: 'fit-content',
            fontWeight: 'bold',
          }}
        >
          {story.status}
        </div>
      </div>
    </div>
  );
};

export default StoryCard;
