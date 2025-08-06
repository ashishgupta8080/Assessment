import React, { useState, useEffect } from "react";
import { useQuery, useMutation, gql } from "@apollo/client";
import "./PostList.scss";
import { FaEye, FaEdit, FaTrash } from 'react-icons/fa';


// GraphQL Queries & Mutations
const GET_POSTS = gql`
  query GetPosts {
    posts {
      id
      title
      content
      createdAt
    }
  }
`;

const UPDATE_POST = gql`
  mutation UpdatePost($id: ID!, $title: String!, $content: String!) {
    updatePost(id: $id, title: $title, content: $content) {
      id
      title
      content
      createdAt
    }
  }
`;

const DELETE_POST = gql`
  mutation DeletePost($id: ID!) {
    deletePost(id: $id)
  }
`;

const PostList = ({ searchTerm = "" }) => {
  const { loading, error, data, refetch } = useQuery(GET_POSTS);
  const [updatePost] = useMutation(UPDATE_POST);
  const [deletePost] = useMutation(DELETE_POST);

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [selectedPost, setSelectedPost] = useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editForm, setEditForm] = useState({ title: "", content: "" });

  // Responsive
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Modal Handlers
  const openViewModal = (post) => {
    setSelectedPost(post);
    setIsViewModalOpen(true);
  };

  const openEditModal = (post) => {
    setSelectedPost(post);
    setEditForm({ title: post.title, content: post.content });
    setIsEditModalOpen(true);
  };

  const openDeleteModal = (post) => {
    setSelectedPost(post);
    setIsDeleteModalOpen(true);
  };

  const closeModals = () => {
    setSelectedPost(null);
    setIsViewModalOpen(false);
    setIsEditModalOpen(false);
    setIsDeleteModalOpen(false);
  };

  // Edit Handler
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      await updatePost({
        variables: {
          id: selectedPost.id,
          title: editForm.title,
          content: editForm.content,
        },
      });
      await refetch();
      closeModals();
    } catch (err) {
      console.error("Error updating post:", err);
    }
  };

  // Delete Handler
  const handleDeleteConfirm = async () => {
    try {
      await deletePost({ variables: { id: selectedPost.id } });
      await refetch();
      closeModals();
    } catch (err) {
      console.error("Error deleting post:", err);
    }
  };

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p className="error">Error fetching posts: {error.message}</p>;

  const filteredPosts = data.posts.filter((post) =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isMobile) {
    return (
      <div className="mobile-post-list">
        <h2>All Blog Posts</h2>
        {filteredPosts.length === 0 ? (
          <p>No blog posts found.</p>
        ) : (
          filteredPosts.map((post) => (
            <div className="mobile-post-title" key={post.id} onClick={() => openViewModal(post)}>
              {post.title}
            </div>
          ))
        )}

        {isViewModalOpen && selectedPost && (
          <div className="mobile-post-modal" onClick={closeModals}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h2>{selectedPost.title}</h2>
              <p>{selectedPost.content}</p>
              <p>
                <b>Created:</b> {new Date(selectedPost.createdAt).toLocaleDateString()}
              </p>
              <button onClick={closeModals}>Close</button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="post-list">
      <h2>All Blog Posts</h2>
      {filteredPosts.length === 0 ? (
        <p>No blog posts found.</p>
      ) : (
        <table className="post-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Created Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPosts.map((post) => (
              <tr key={post.id}>
                <td>{post.title}</td>
                <td>{new Date(post.createdAt).toLocaleDateString()}</td>
                <td className="action-buttons">
  <button onClick={() => openViewModal(post)} title="View">
    <FaEye />
  </button>
  <button onClick={() => openEditModal(post)} title="Edit">
    <FaEdit />
  </button>
  <button onClick={() => openDeleteModal(post)} title="Delete">
    <FaTrash />
  </button>
</td>

              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* View Modal */}
      {isViewModalOpen && selectedPost && (
        <div className="mobile-post-modal" onClick={closeModals}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedPost.title}</h2>
            <p>{selectedPost.content}</p>
            <p>
              <b>Created:</b> {new Date(selectedPost.createdAt).toLocaleDateString()}
            </p>
            <button onClick={closeModals}>Close</button>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {isEditModalOpen && selectedPost && (
        <div className="mobile-post-modal" onClick={closeModals}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Edit Post</h2>
            <form onSubmit={handleEditSubmit}>
              <input
                type="text"
                value={editForm.title}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                required
              />
              <textarea
                value={editForm.content}
                onChange={(e) => setEditForm({ ...editForm, content: e.target.value })}
                rows={6}
                required
              />
              <div className="modal-actions">
                <button type="submit" className="save-btn">Update</button>
                <button type="button" onClick={closeModals} className="cancel-btn">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && selectedPost && (
        <div className="mobile-post-modal" onClick={closeModals}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Confirm Delete</h3>
            <p>Are you sure you want to delete this post?</p>
            <div className="modal-actions">
              <button onClick={handleDeleteConfirm} className="save-btn">Yes, Delete</button>
              <button onClick={closeModals} className="cancel-btn">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PostList;
