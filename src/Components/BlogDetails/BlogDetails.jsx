import React from 'react';
import { useParams, Link } from 'react-router-dom';
import data from '../../assets/posts.json';

export default function BlogDetails() {
  const { id } = useParams(); 
  const post = data.posts.find(p => p.id.toString() === id);

  if (!post) {
    return (
      <div className="text-center py-5 text-white d-flex flex-column justify-content-center align-items-center" style={{ backgroundColor: '#0d0d0d', minHeight: '100vh' }}>
        <h2 className="mb-4">عذراً، المقالة غير موجودة 😕</h2>
        <Link to="/blog" className="btn rounded-pill px-4 py-2" style={{ backgroundColor: '#FF6B00', color: 'white' }}>العودة للمدونة</Link>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#0d0d0d', minHeight: '100vh', direction: 'rtl', fontFamily: 'Cairo, sans-serif' }} className="py-5 text-white">
      <div className="container" style={{ maxWidth: '800px' }}>
        
       
        <Link to="/blog" className="text-decoration-none mb-4 d-inline-block" style={{ color: '#a0a0a0', transition: '0.3s' }}>
          <i className="fa-solid fa-arrow-right me-2"></i> العودة للمدونة
        </Link>

       
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-100 rounded-4 mb-4" 
          style={{ height: '450px', objectFit: 'cover', border: '1px solid #222' }} 
        />

       
        <div className="d-flex flex-wrap align-items-center gap-3 mb-4 small" style={{ color: '#a0a0a0' }}>
          <span className="badge rounded-pill px-3 py-2" style={{ backgroundColor: 'rgba(255, 107, 0, 0.1)', color: '#FF6B00', border: '1px solid #FF6B00' }}>
            {post.category}
          </span>
          <span><i className="fa-regular fa-clock text-warning me-1"></i> {post.readTime}</span>
          <span>•</span>
          <span><i className="fa-regular fa-calendar me-1"></i> {post.date}</span>
        </div>

      
        <h1 className="fw-bold mb-4" style={{ color: 'white', lineHeight: '1.5', fontSize: '2.5rem' }}>{post.title}</h1>

       
        <div className="d-flex align-items-center gap-3 mb-5 p-3 rounded-4" style={{ backgroundColor: '#131313', border: '1px solid #222' }}>
          <img src={post.author.avatar} alt="author" className="rounded-circle" width="60" height="60" style={{ objectFit: 'cover' }} />
          <div>
            <h6 className="mb-1 text-white fw-bold" style={{ fontSize: '1.1rem' }}>{post.author.name}</h6>
            <span style={{ color: '#FF6B00', fontSize: '0.9rem' }}>{post.author.role}</span>
          </div>
        </div>

       
        <div className="article-content" style={{ lineHeight: '2.2', fontSize: '1.2rem', color: '#cccccc', whiteSpace: 'pre-wrap' }}>
          {post.content}
        </div>

      </div>
    </div>
  );
}