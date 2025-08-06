// components/BlogList.jsx
import React from 'react';
import './BlogList.scss';

function BlogList({ searchTerm }) {
  const posts = JSON.parse(localStorage.getItem('blogs')) || [];

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="blog-list">
      <h2>All Blog Posts</h2>
      {filteredPosts.length === 0 ? (
        <p>No blog posts found.</p>
      ) : (
        <table className="blog-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Created Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredPosts.map((post, index) => (
              <tr key={index}>
                <td>{post.title}</td>
                <td>{post.author}</td>
                <td>{new Date(post.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default BlogList;
