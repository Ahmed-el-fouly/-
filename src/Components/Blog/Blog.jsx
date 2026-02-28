import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; 
import data from '../../assets/posts.json'; 

export default function Blog() {
  const { posts, categories } = data;

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('جميع المقالات');
  const [isGrid, setIsGrid] = useState(true);
  
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory]);

  const filteredPosts = posts.filter(post => {
    const matchCategory = selectedCategory === 'جميع المقالات' || post.category === selectedCategory;
    const matchSearch = post.title.includes(searchTerm) || post.excerpt.includes(searchTerm);
    return matchCategory && matchSearch;
  });

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const colors = { bg: '#0d0d0d', cardBg: '#131313', primary: '#FF6B00', border: '#222', textGray: '#a0a0a0' };

  return (
    <div style={{ backgroundColor: colors.bg, minHeight: '100vh', direction: 'rtl', fontFamily: 'Cairo, sans-serif' }} className="py-5 text-white">
      <div className="container">
        
        <div className="text-center mb-5 mt-3">
          <span className="d-inline-block rounded-pill px-3 py-1 mb-3" style={{ border: `1px solid ${colors.primary}`, color: colors.primary, backgroundColor: 'rgba(255, 107, 0, 0.1)', fontSize: '0.85rem' }}>
             ● مدونتنا ●
          </span>
          <h1 className="fw-bold h2 mb-3">استكشف <span style={{ color: colors.primary }}>مقالاتنا</span></h1>
          <p className="text-secondary small">اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>
        </div>

        <div className="d-flex flex-column flex-lg-row justify-content-between align-items-center mb-4 gap-3">
          <div className="d-flex flex-wrap gap-2 justify-content-center">
            <button className="btn rounded-pill px-4" style={selectedCategory === 'جميع المقالات' ? { backgroundColor: colors.primary, color: 'white', border: 'none' } : { backgroundColor: 'transparent', color: colors.textGray, border: `1px solid ${colors.border}` }} onClick={() => setSelectedCategory('جميع المقالات')}>جميع المقالات</button>
            {categories.map((cat, index) => (
              <button key={index} className="btn rounded-pill px-4" style={selectedCategory === cat.name ? { backgroundColor: colors.primary, color: 'white', border: 'none' } : { backgroundColor: 'transparent', color: colors.textGray, border: `1px solid ${colors.border}` }} onClick={() => setSelectedCategory(cat.name)}>{cat.name}</button>
            ))}
          </div>

          <div className="position-relative" style={{ width: '100%', maxWidth: '300px' }}>
            <input type="text" className="form-control rounded-pill pe-4" style={{ backgroundColor: colors.cardBg, color: 'white', border: `1px solid ${colors.border}` }} placeholder="ابحث في المقالات..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            <i className="fa-solid fa-search position-absolute top-50 translate-middle-y" style={{ left: '15px', color: colors.textGray }}></i>
          </div>
        </div>

        <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3" style={{ borderColor: colors.border }}>
          <div className="d-flex gap-2">
            <button className="btn btn-sm" style={isGrid ? { backgroundColor: colors.primary, color: 'white' } : { backgroundColor: colors.cardBg, color: colors.textGray, border: `1px solid ${colors.border}` }} onClick={() => setIsGrid(true)}><i className="fa-solid fa-table-cells px-1"></i></button>
            <button className="btn btn-sm" style={!isGrid ? { backgroundColor: colors.primary, color: 'white' } : { backgroundColor: colors.cardBg, color: colors.textGray, border: `1px solid ${colors.border}` }} onClick={() => setIsGrid(false)}><i className="fa-solid fa-list px-1"></i></button>
          </div>
          <div style={{ color: colors.textGray, fontSize: '0.9rem' }}>عرض {filteredPosts.length} مقالة</div>
        </div>

        <div className={isGrid ? "row g-4" : "d-flex flex-column gap-4"}>
          {currentPosts.length > 0 ? (
            currentPosts.map(post => (
              <div key={post.id} className={isGrid ? "col-lg-4 col-md-6" : "col-12"}>
                
                <div className={`card h-100 rounded-4 overflow-hidden ${!isGrid && 'd-flex flex-row'}`} style={{ backgroundColor: colors.cardBg, border: `1px solid ${colors.border}` }}>
                  <div className="position-relative" style={{ width: isGrid ? '100%' : '35%', minWidth: isGrid ? 'auto' : '250px' }}>
                    <Link to={`/blog/${post.id}`}>
                      <img src={post.image} className={isGrid ? "card-img-top" : "img-fluid h-100"} alt={post.title} style={{ objectFit: 'cover', height: isGrid ? '220px' : '100%', cursor: 'pointer' }} />
                    </Link>
                    <span className="position-absolute top-0 end-0 m-3 badge rounded-pill" style={{ backgroundColor: 'rgba(0,0,0,0.6)', color: 'white', backdropFilter: 'blur(4px)' }}>{post.category}</span>
                  </div>
                  
                  <div className="card-body p-4 d-flex flex-column" style={{ width: isGrid ? '100%' : '65%' }}>
                    <div className="d-flex align-items-center gap-2 mb-3" style={{ color: colors.textGray, fontSize: '0.8rem' }}>
                       <i className="fa-regular fa-clock text-warning"></i> <span>{post.readTime}</span><span className="mx-1">•</span><span>{post.date}</span>
                    </div>
                    
                    <Link to={`/blog/${post.id}`} className="text-decoration-none">
                      <h5 className="card-title fw-bold text-white mb-3" style={{ fontSize: '1.1rem', lineHeight: '1.5' }}>{post.title}</h5>
                    </Link>
                    
                    <p className="card-text mb-4 flex-grow-1" style={{ color: colors.textGray, fontSize: '0.9rem', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{post.excerpt}</p>
                    
                    <div className="d-flex justify-content-between align-items-center mt-auto pt-3 border-top" style={{ borderColor: colors.border }}>
                      <div className="d-flex align-items-center gap-2">
                        <img src={post.author.avatar} alt="author" className="rounded-circle" width="35" height="35" style={{ objectFit: 'cover' }} />
                        <div className="d-flex flex-column">
                          <span className="text-white fw-bold" style={{ fontSize: '0.85rem' }}>{post.author.name}</span>
                          <span style={{ color: colors.textGray, fontSize: '0.75rem' }}>{post.author.role}</span>
                        </div>
                      </div>
                      
                     
                      <Link to={`/blog/${post.id}`} className="d-flex justify-content-center align-items-center rounded-circle text-decoration-none" style={{ width: '35px', height: '35px', border: `1px solid ${colors.border}`, color: colors.primary, transition: '0.3s' }}>
                        <i className="fa-solid fa-chevron-left" style={{ fontSize: '0.8rem' }}></i>
                      </Link>
                    </div>
                  </div>
                </div>

              </div>
            ))
          ) : (
            <div className="col-12 text-center py-5" style={{ color: colors.textGray }}>
              <i className="fa-solid fa-folder-open mb-3" style={{ fontSize: '3rem', color: colors.primary }}></i>
              <h3>عذراً، لا توجد مقالات تطابق بحثك</h3>
            </div>
          )}
        </div>

        {totalPages > 1 && (
          <div className="d-flex justify-content-center align-items-center mt-5 gap-2">
            <button className="btn rounded-circle d-flex justify-content-center align-items-center" style={{ width: '40px', height: '40px', backgroundColor: colors.cardBg, color: currentPage === 1 ? '#555' : 'white', border: `1px solid ${colors.border}` }} onClick={() => paginate(currentPage - 1)} disabled={currentPage === 1}><i className="fa-solid fa-chevron-right"></i></button>
            {[...Array(totalPages)].map((_, i) => (
              <button key={i} className="btn rounded-circle d-flex justify-content-center align-items-center" style={{ width: '40px', height: '40px', backgroundColor: currentPage === i + 1 ? colors.primary : colors.cardBg, color: 'white', border: currentPage === i + 1 ? 'none' : `1px solid ${colors.border}` }} onClick={() => paginate(i + 1)}>{i + 1}</button>
            ))}
            <button className="btn rounded-circle d-flex justify-content-center align-items-center" style={{ width: '40px', height: '40px', backgroundColor: colors.cardBg, color: currentPage === totalPages ? '#555' : 'white', border: `1px solid ${colors.border}` }} onClick={() => paginate(currentPage + 1)} disabled={currentPage === totalPages}><i className="fa-solid fa-chevron-left"></i></button>
          </div>
        )}

      </div>
    </div>
  );
}