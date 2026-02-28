import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import data from '../../assets/posts.json';

export default function Home() {
  const colors = {
    bg: '#0d0d0d',
    cardBg: '#131313',
    primary: '#FF6B00',
    border: '#222',
    textGray: '#a0a0a0'
  };

  const [hoveredCategory, setHoveredCategory] = useState(null);

  const featuredPosts = data.posts.filter(post => post.featured).slice(0, 3);
  const categories = data.categories;
  const latestPosts = data.posts.slice(0, 3);

  const getCategoryIcon = (categoryName) => {
    switch (categoryName) {
      case 'إضاءة': return 'fa-solid fa-lightbulb';
      case 'بورتريه': return 'fa-solid fa-user';
      case 'مناظر طبيعية': return 'fa-solid fa-mountain-sun';
      case 'تقنيات': return 'fa-solid fa-sliders';
      case 'معدات': return 'fa-solid fa-camera';
      default: return 'fa-solid fa-layer-group';
    }
  };

  return (
    <div style={{ backgroundColor: colors.bg, minHeight: '100vh', direction: 'rtl', fontFamily: 'Cairo, sans-serif' }} className="text-white pb-5">
      
    
      <div className="d-flex flex-column justify-content-center align-items-center py-5" style={{ minHeight: '85vh' }}>
        <div className="container text-center mt-5">
          <div className="mb-4">
            <span className="d-inline-block rounded-pill px-3 py-1" style={{ border: `1px solid ${colors.border}`, color: colors.textGray, backgroundColor: 'rgba(255,107,0,0.05)', fontSize: '0.9rem' }}>
              <span style={{ color: colors.primary, marginRight: '5px' }}>● ●</span> مرحباً بك في عدسة
            </span>
          </div>
          <h1 className="display-3 fw-bold mb-4" style={{ lineHeight: '1.4' }}>
            اكتشف <span style={{ color: colors.primary }}>فن</span> <br />
            التصوير الفوتوغرافي
          </h1>
          <p className="lead mx-auto mb-5" style={{ maxWidth: '600px', color: colors.textGray, fontSize: '1.15rem' }}>
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>
          <div className="d-flex justify-content-center align-items-center gap-3 mb-5 flex-wrap">
            <Link to="/blog" className="btn rounded-pill px-4 py-2 d-flex align-items-center gap-2" style={{ backgroundColor: colors.primary, color: 'white', border: 'none', fontWeight: 'bold' }}>
              استكشف المقالات <i className="fa-solid fa-arrow-left"></i>
            </Link>
            <Link to="/about" className="btn rounded-pill px-4 py-2 d-flex align-items-center gap-2" style={{ backgroundColor: 'transparent', color: 'white', border: `1px solid ${colors.textGray}`, fontWeight: 'bold' }}>
              <i className="fa-solid fa-circle-info"></i> اعرف المزيد
            </Link>
          </div>

          <div className="row justify-content-center g-3 mt-3">
            <div className="col-6 col-md-3 col-lg-2">
              <div className="p-3 rounded-4 h-100 d-flex flex-column justify-content-center align-items-center" style={{ backgroundColor: colors.cardBg, border: `1px solid ${colors.border}` }}>
                <i className="fa-solid fa-newspaper mb-3" style={{ color: colors.primary, fontSize: '24px' }}></i>
                <h4 className="fw-bold text-white mb-1">50+</h4>
                <p className="mb-0 small" style={{ color: colors.textGray }}>مقالة</p>
              </div>
            </div>
            <div className="col-6 col-md-3 col-lg-2">
              <div className="p-3 rounded-4 h-100 d-flex flex-column justify-content-center align-items-center" style={{ backgroundColor: colors.cardBg, border: `1px solid ${colors.border}` }}>
                <i className="fa-solid fa-users mb-3" style={{ color: colors.primary, fontSize: '24px' }}></i>
                <h4 className="fw-bold text-white mb-1">+10ألف</h4>
                <p className="mb-0 small" style={{ color: colors.textGray }}>قارئ</p>
              </div>
            </div>
            <div className="col-6 col-md-3 col-lg-2">
              <div className="p-3 rounded-4 h-100 d-flex flex-column justify-content-center align-items-center" style={{ backgroundColor: colors.cardBg, border: `1px solid ${colors.border}` }}>
                <i className="fa-solid fa-folder mb-3" style={{ color: colors.primary, fontSize: '24px' }}></i>
                <h4 className="fw-bold text-white mb-1">4</h4>
                <p className="mb-0 small" style={{ color: colors.textGray }}>تصنيفات</p>
              </div>
            </div>
            <div className="col-6 col-md-3 col-lg-2">
              <div className="p-3 rounded-4 h-100 d-flex flex-column justify-content-center align-items-center" style={{ backgroundColor: colors.cardBg, border: `1px solid ${colors.border}` }}>
                <i className="fa-solid fa-pen-nib mb-3" style={{ color: colors.primary, fontSize: '24px' }}></i>
                <h4 className="fw-bold text-white mb-1">6</h4>
                <p className="mb-0 small" style={{ color: colors.textGray }}>كاتب</p>
              </div>
            </div>
          </div>
        </div>
      </div>

     
      <div className="container pt-5 mt-3 border-top" style={{ borderColor: colors.border }}>
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-5 gap-3">
          <div>
            <span className="badge rounded-pill mb-3 px-3 py-2" style={{ border: `1px solid ${colors.border}`, backgroundColor: 'transparent', color: colors.primary }}>
              ● مميز
            </span>
            <h2 className="fw-bold h1 text-white mb-2">مقالات مختارة</h2>
            <p className="text-secondary mb-0">محتوى منتقى لبدء رحلة تعلمك</p>
          </div>
          <Link to="/blog" className="btn rounded-pill px-4 py-2" style={{ backgroundColor: colors.primary, color: 'white', fontWeight: 'bold' }}>
            عرض الكل <i className="fa-solid fa-chevron-left ms-2"></i>
          </Link>
        </div>

        <div className="d-flex flex-column gap-4">
          {featuredPosts.map(post => (
            <div key={post.id} className="card rounded-4 overflow-hidden" style={{ backgroundColor: colors.cardBg, border: `1px solid ${colors.border}` }}>
              <div className="row g-0 h-100 flex-row-reverse">
                <div className="col-lg-7 d-flex flex-column p-4 p-md-5">
                  <div className="d-flex align-items-center gap-3 mb-4">
                    <span className="badge rounded-pill px-3 py-2" style={{ backgroundColor: 'rgba(255, 107, 0, 0.1)', color: colors.primary, border: `1px solid ${colors.primary}` }}>
                      {post.category}
                    </span>
                    <span className="text-secondary small">
                      <i className="fa-regular fa-clock text-warning"></i> {post.readTime}
                    </span>
                  </div>
                  <h3 className="fw-bold mb-3">
                    <Link to={`/blog/${post.id}`} className="text-decoration-none" style={{ color: colors.primary, lineHeight: '1.4' }}>{post.title}</Link>
                  </h3>
                  <p className="text-secondary mb-4 flex-grow-1" style={{ fontSize: '1.05rem', lineHeight: '1.7' }}>{post.excerpt}</p>
                  <div className="d-flex justify-content-between align-items-center mt-auto pt-3">
                    <div className="d-flex align-items-center gap-3">
                      <div className="position-relative">
                        <img src={post.author.avatar} alt={post.author.name} className="rounded-circle" width="50" height="50" style={{ objectFit: 'cover' }} />
                        <span className="position-absolute bottom-0 end-0 rounded-circle" style={{ width: '12px', height: '12px', backgroundColor: colors.primary, border: `2px solid ${colors.cardBg}` }}></span>
                      </div>
                      <div className="d-flex flex-column">
                        <span className="text-white fw-bold" style={{ fontSize: '0.95rem' }}>{post.author.name}</span>
                        <span className="text-secondary" style={{ fontSize: '0.8rem' }}>{post.date}</span>
                      </div>
                    </div>
                    <Link to={`/blog/${post.id}`} className="text-decoration-none fw-bold" style={{ color: colors.primary }}>
                      اقرأ المقال <i className="fa-solid fa-arrow-left ms-1"></i>
                    </Link>
                  </div>
                </div>
                <div className="col-lg-5 position-relative">
                  <Link to={`/blog/${post.id}`}>
                    <img src={post.image} alt={post.title} className="w-100 h-100" style={{ objectFit: 'cover', minHeight: '300px' }} />
                  </Link>
                  <span className="badge rounded-pill position-absolute top-0 end-0 m-4 px-3 py-2" style={{ backgroundColor: '#FFB800', color: '#000', fontWeight: 'bold' }}>
                    <i className="fa-solid fa-star me-1"></i> مميز
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    
      <div className="container pt-5 mt-5 border-top" style={{ borderColor: colors.border }}>
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-5 gap-3">
          <div>
            <span className="badge rounded-pill mb-3 px-3 py-2" style={{ border: `1px solid ${colors.border}`, backgroundColor: 'transparent', color: colors.primary }}>
              ● ● الأحدث
            </span>
            <h2 className="fw-bold h1 text-white mb-2">أحدث المقالات</h2>
            <p className="text-secondary mb-0">محتوى جديد طازج من المطبعة</p>
          </div>
          <Link to="/blog" className="text-decoration-none fw-bold" style={{ color: colors.primary }}>
             عرض جميع المقالات <i className="fa-solid fa-arrow-left ms-1"></i>
          </Link>
        </div>

        <div className="row g-4">
          {latestPosts.map(post => (
            <div key={post.id} className="col-lg-4 col-md-6">
              <div className="card h-100 rounded-4 overflow-hidden" style={{ backgroundColor: colors.cardBg, border: `1px solid ${colors.border}` }}>
                <div className="position-relative">
                  <Link to={`/blog/${post.id}`}>
                    <img src={post.image} className="card-img-top" alt={post.title} style={{ objectFit: 'cover', height: '220px' }} />
                  </Link>
                  <span className="position-absolute top-0 end-0 m-3 badge rounded-pill" style={{ backgroundColor: '#131313', color: 'white', border: `1px solid ${colors.border}` }}>
                    {post.category}
                  </span>
                </div>
                <div className="card-body p-4 d-flex flex-column">
                  <div className="d-flex align-items-center gap-2 mb-3" style={{ color: colors.textGray, fontSize: '0.8rem' }}>
                      <i className="fa-regular fa-clock text-warning"></i> <span>{post.readTime}</span><span className="mx-1">•</span><span>{post.date}</span>
                  </div>
                  <Link to={`/blog/${post.id}`} className="text-decoration-none">
                    <h5 className="card-title fw-bold text-white mb-3" style={{ fontSize: '1.1rem', lineHeight: '1.5' }}>{post.title}</h5>
                  </Link>
                  <p className="card-text mb-4 flex-grow-1" style={{ color: colors.textGray, fontSize: '0.9rem', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{post.excerpt}</p>
                  <div className="d-flex justify-content-between align-items-center mt-auto pt-3">
                    <div className="d-flex align-items-center gap-2">
                      <img src={post.author.avatar} alt="author" className="rounded-circle" width="35" height="35" style={{ objectFit: 'cover' }} />
                      <div className="d-flex flex-column">
                        <span className="text-white fw-bold" style={{ fontSize: '0.85rem' }}>{post.author.name}</span>
                        <span style={{ color: colors.textGray, fontSize: '0.75rem' }}>{post.author.role}</span>
                      </div>
                    </div>
                    <Link to={`/blog/${post.id}`} className="d-flex justify-content-center align-items-center rounded-circle text-decoration-none" style={{ width: '35px', height: '35px', border: `1px solid ${colors.primary}`, color: colors.primary, transition: '0.3s' }}>
                      <i className="fa-solid fa-chevron-left" style={{ fontSize: '0.8rem' }}></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

   
      <div className="container pt-5 mt-5 border-top" style={{ borderColor: colors.border }}>
        <div className="text-center mb-5">
          <span className="d-inline-block rounded-pill px-3 py-1 mb-3" style={{ border: `1px solid ${colors.border}`, color: colors.primary, backgroundColor: 'transparent', fontSize: '0.85rem' }}>
            ● ● التصنيفات
          </span>
          <h2 className="fw-bold h1 text-white mb-2">استكشف حسب الموضوع</h2>
          <p className="text-secondary">اعثر على محتوى مصمم حسب اهتماماتك</p>
        </div>

        <div className="row justify-content-center g-3">
          {categories.map((cat, index) => {
            const isHovered = hoveredCategory === cat.name;
            return (
              <div key={index} className="col-6 col-md-4 col-lg flex-lg-fill">
                <Link to="/blog" className="text-decoration-none">
                  <div 
                    className="card h-100 rounded-4 text-center p-4 position-relative overflow-hidden"
                    style={{ backgroundColor: isHovered ? colors.primary : colors.cardBg, borderColor: isHovered ? colors.primary : colors.border, transition: 'all 0.3s ease', cursor: 'pointer' }}
                    onMouseEnter={() => setHoveredCategory(cat.name)}
                    onMouseLeave={() => setHoveredCategory(null)}
                  >
                    <div className="d-flex justify-content-center mb-3">
                      <div className="rounded-3 d-flex justify-content-center align-items-center" style={{ width: '50px', height: '50px', backgroundColor: isHovered ? 'rgba(255,255,255,0.2)' : 'rgba(255,107,0,0.1)', color: isHovered ? 'white' : colors.primary, transition: 'all 0.3s ease' }}>
                        <i className={getCategoryIcon(cat.name)} style={{ fontSize: '1.4rem' }}></i>
                      </div>
                    </div>
                    <h5 className="fw-bold mb-1" style={{ color: 'white' }}>{cat.name}</h5>
                    <p className="small mb-0" style={{ color: isHovered ? 'rgba(255,255,255,0.8)' : colors.textGray }}>{cat.count} مقالة</p>
                    {isHovered && (
                      <div className="position-absolute" style={{ left: '20px', top: '50%', transform: 'translateY(-50%)' }}>
                        <div className="rounded-circle d-flex justify-content-center align-items-center" style={{ width: '30px', height: '30px', backgroundColor: 'rgba(255,255,255,0.3)', color: 'white' }}>
                          <i className="fa-solid fa-chevron-left" style={{ fontSize: '0.8rem' }}></i>
                        </div>
                      </div>
                    )}
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>

     
      <div className="container pt-5 mt-5">
        <div className="card rounded-4 p-4 p-md-5 text-center mx-auto" style={{ backgroundColor: colors.cardBg, border: `1px solid ${colors.border}`, maxWidth: '850px' }}>

       
          <div className="d-flex justify-content-center mb-4">
            <div className="rounded-4 d-flex justify-content-center align-items-center" style={{ width: '60px', height: '60px', backgroundColor: colors.primary, color: 'white' }}>
              <i className="fa-regular fa-envelope-open" style={{ fontSize: '1.8rem' }}></i>
            </div>
          </div>

        
          <h2 className="fw-bold text-white mb-3">اشترك في نشرتنا الإخبارية</h2>
          <p className="text-secondary mx-auto mb-4" style={{ maxWidth: '600px', fontSize: '1.05rem' }}>
            احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني
          </p>

      
          <form className="d-flex flex-column flex-sm-row justify-content-center gap-3 mb-4 mx-auto" style={{ width: '100%', maxWidth: '550px' }} onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              className="form-control rounded-3 py-2 px-3 text-white"
              placeholder="أدخل بريدك الإلكتروني"
              style={{ backgroundColor: '#0a0a0a', border: `1px solid ${colors.border}` }}
              required
            />
            <button
              type="submit"
              className="btn px-4 py-2 rounded-3 fw-bold flex-shrink-0"
              style={{ backgroundColor: colors.primary, color: 'white' }}
            >
              اشترك الآن
            </button>
          </form>

          
          <div className="d-flex flex-wrap justify-content-center align-items-center gap-3 small" style={{ color: colors.textGray }}>
            
           
            <div className="d-flex align-items-center gap-2">
              <div className="d-flex" style={{ direction: 'ltr' }}>
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop" alt="user" className="rounded-circle" style={{ width: '28px', height: '28px', border: `2px solid ${colors.cardBg}`, marginLeft: '-10px', zIndex: 3 }} />
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop" alt="user" className="rounded-circle" style={{ width: '28px', height: '28px', border: `2px solid ${colors.cardBg}`, marginLeft: '-10px', zIndex: 2 }} />
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop" alt="user" className="rounded-circle" style={{ width: '28px', height: '28px', border: `2px solid ${colors.cardBg}`, zIndex: 1 }} />
              </div>
              <span style={{ direction: 'rtl' }}>انضم لـ +10,000 مصور</span>
            </div>

            <span className="d-none d-sm-inline">•</span>
            <span>بدون إزعاج</span>
            <span className="d-none d-sm-inline">•</span>
            <span>إلغاء الاشتراك في أي وقت</span>
          </div>

        </div>
      </div>

    </div>
  );
}