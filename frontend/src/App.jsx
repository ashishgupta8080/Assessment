// App.jsx
import React, { useState } from 'react';
import { ApolloClient, InMemoryCache, ApolloProvider } from '@apollo/client';
import BlogList from './components/BlogList';
import BlogForm from './components/BlogForm';
import './App.scss';
import PostList from './components/PostList';

const client = new ApolloClient({
  uri: 'http://localhost:4000/graphql', // or your GraphQL server
  cache: new InMemoryCache(),
});

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);

  const handleSearchChange = (e) => setSearchTerm(e.target.value);

  return (
    <ApolloProvider client={client}>
      <div className="app">
        {/* Hero Section */}
        <section className="hero">
          <h1>Welcome to DevBlog</h1>
          <p>Discover and share insightful tech blogs.</p>
        </section>

        {/* Search + Write Button */}
        <section className="toolbar">
          <input
            type="text"
            placeholder="Search blogs by title..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="search-bar"
            
          />
          <button className="write-btn" onClick={() => setShowModal(true)}>
           <b>+ Write Post</b>
          </button>
        </section>

        {/* Blog List 
        <BlogList searchTerm={searchTerm} />*/}
        <PostList searchTerm={searchTerm}/>

        {/* Modal for BlogForm */}
        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="close-btn" onClick={() => setShowModal(false)}>
                &times;
              </button>
              <BlogForm closeModal={() => setShowModal(false)} />
            </div>
          </div>
        )}
      </div>
    </ApolloProvider>
  );
}

export default App;
