import { useEffect, useState } from 'react';
import api from '../api';

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadFeed = async () => {
      try {
        const { data } = await api.get('/posts/feed');
        setPosts(data.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load feed');
      }
    };
    loadFeed();
  }, []);

  return (
    <div className="page-card">
      <h2>Feed</h2>
      {error && <div className="error">{error}</div>}
      {posts.length === 0 ? (
        <p>No posts yet.</p>
      ) : (
        <div className="feed-list">
          {posts.map((post) => (
            <div key={post.id} className="post-card">
              <h3>{post.title}</h3>
              <p>{post.content}</p>
              <div className="meta">By {post.username} · {post.likes_count} likes · {post.comments_count} comments</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Feed;
