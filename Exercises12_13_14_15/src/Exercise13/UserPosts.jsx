import { useState, useEffect } from 'react';

export default function UserPosts() {
  const [posts, setPosts] = useState([]);
  const [userId, setUserId] = useState(1);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
      .then(res => res.json())
      .then(data => setPosts(data.slice(0, 2))); // Lấy 2 bài mẫu để hiển thị gọn
  }, [userId]);

  return (
    <div style={{ padding: '10px', border: '1px solid #ddd', marginBottom: '10px', borderRadius: '5px' }}>
      <h5 style={{ margin: '0 0 8px 0' }}>1. Data Fetching (User ID)</h5>
      <input type="number" value={userId} onChange={e => setUserId(Number(e.target.value))} min="1" style={{ width: '50px' }} />
      <div style={{ marginTop: '5px', padding: '5px', background: '#fcfcfc' }}>
        {posts.map(post => (
          <div key={post.id} style={{ borderBottom: '1px solid #eee', paddingBottom: '3px' }}>
            <h6 style={{ margin: '4px 0', color: '#1976d2' }}>{post.title}</h6>
          </div>
        ))}
      </div>
    </div>
  );
}