import React from 'react'
import data from '../../assets/posts.json';

export default function About() {
    const teamMembers = data.posts.map(post => post.author);
    return <>
        <div style={{ backgroundColor: '#0d0d0d', minHeight: '100vh', direction: 'rtl', fontFamily: 'Cairo, sans-serif' }} className="py-5 text-white">


            <div className="container text-center mb-5">


                <span
                    className="d-inline-block rounded-pill px-3 py-1 mb-4 fw-bold"
                    style={{ border: '1px solid #FF6B00', color: '#FF6B00', backgroundColor: 'rgba(255, 107, 0, 0.1)' }}
                >
                    ● من نحن ●
                </span>


                <h1 className="display-4 fw-bold mb-4">
                    مهمتنا هي <span style={{ color: '#FF6B00' }}>الإعلام والإلهام</span>
                </h1>


                <p className="lead mx-auto mb-5" style={{ maxWidth: '700px', color: '#a0a0a0', fontSize: '1.1rem' }}>
                    مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.
                </p>


                <div className="row g-4 justify-content-center">


                    <div className="col-lg-3 col-6">
                        <div className="p-4 h-100 rounded-4 d-flex flex-column align-items-center justify-content-center"
                            style={{ backgroundColor: '#131313', border: '1px solid #222' }}>
                            <i className="fa-solid fa-users mb-3" style={{ fontSize: '32px', color: '#FF6B00' }}></i>
                            <h3 className="fw-bold h2 mb-1" style={{ color: '#FF6B00' }}>+2 مليون</h3>
                            <p className="small mb-0 text-secondary">قارئ شهرياً</p>
                        </div>
                    </div>


                    <div className="col-lg-3 col-6">
                        <div className="p-4 h-100 rounded-4 d-flex flex-column align-items-center justify-content-center"
                            style={{ backgroundColor: '#131313', border: '1px solid #222' }}>
                            <i className="fa-solid fa-newspaper mb-3" style={{ fontSize: '32px', color: '#FF6B00' }}></i>
                            <h3 className="fw-bold h2 mb-1" style={{ color: '#FF6B00' }}>+500</h3>
                            <p className="small mb-0 text-secondary">مقالة منشورة</p>
                        </div>
                    </div>


                    <div className="col-lg-3 col-6">
                        <div className="p-4 h-100 rounded-4 d-flex flex-column align-items-center justify-content-center"
                            style={{ backgroundColor: '#131313', border: '1px solid #222' }}>
                            <i className="fa-solid fa-pen-nib mb-3" style={{ fontSize: '32px', color: '#FF6B00' }}></i>
                            <h3 className="fw-bold h2 mb-1" style={{ color: '#FF6B00' }}>+50</h3>
                            <p className="small mb-0 text-secondary">كاتب خبير</p>
                        </div>
                    </div>


                    <div className="col-lg-3 col-6">
                        <div className="p-4 h-100 rounded-4 d-flex flex-column align-items-center justify-content-center"
                            style={{ backgroundColor: '#131313', border: '1px solid #222' }}>
                            <i className="fa-solid fa-layer-group mb-3" style={{ fontSize: '32px', color: '#FF6B00' }}></i>
                            <h3 className="fw-bold h2 mb-1" style={{ color: '#FF6B00' }}>+15</h3>
                            <p className="small mb-0 text-secondary">تصنيف</p>
                        </div>
                    </div>

                </div>
            </div>


            <div className="container text-center pt-5 mt-4">
                <div className="mb-5">
                    <h2 className="fw-bold h1" style={{ color: '#FF6B00' }}>| قيمنا |</h2>
                    <p className="small mt-2 text-secondary">المبادئ التي توجه كل ما نقوم بإنشائه</p>
                </div>

                <div className="row g-4">


                    <div className="col-md-3 col-sm-6">
                        <div className="p-4 h-100 rounded-4" style={{ backgroundColor: '#131313', border: '1px solid #222' }}>
                            <div className="mb-3 d-inline-flex align-items-center justify-content-center"
                                style={{ width: '60px', height: '60px', borderRadius: '50%', border: '1px solid #FF6B00', color: '#FF6B00', backgroundColor: 'rgba(255,107,0,0.05)' }}>
                                <i className="fa-solid fa-bullseye" style={{ fontSize: '24px' }}></i>
                            </div>
                            <h5 className="fw-bold mb-2 text-white">الجودة أولاً</h5>
                            <p className="small mb-0 text-secondary">محتوى مدروس ومكتوب بخبرة</p>
                        </div>
                    </div>


                    <div className="col-md-3 col-sm-6">
                        <div className="p-4 h-100 rounded-4" style={{ backgroundColor: '#131313', border: '1px solid #222' }}>
                            <div className="mb-3 d-inline-flex align-items-center justify-content-center"
                                style={{ width: '60px', height: '60px', borderRadius: '50%', border: '1px solid #FF6B00', color: '#FF6B00', backgroundColor: 'rgba(255,107,0,0.05)' }}>
                                <i className="fa-solid fa-bolt" style={{ fontSize: '24px' }}></i>
                            </div>
                            <h5 className="fw-bold mb-2 text-white">تركيز عملي</h5>
                            <p className="small mb-0 text-secondary">أمثلة واقعية يمكنك تطبيقها اليوم</p>
                        </div>
                    </div>


                    <div className="col-md-3 col-sm-6">
                        <div className="p-4 h-100 rounded-4" style={{ backgroundColor: '#131313', border: '1px solid #222' }}>
                            <div className="mb-3 d-inline-flex align-items-center justify-content-center"
                                style={{ width: '60px', height: '60px', borderRadius: '50%', border: '1px solid #FF6B00', color: '#FF6B00', backgroundColor: 'rgba(255,107,0,0.05)' }}>
                                <i className="fa-solid fa-handshake" style={{ fontSize: '24px' }}></i>
                            </div>
                            <h5 className="fw-bold mb-2 text-white">المجتمع</h5>
                            <p className="small mb-0 text-secondary">تعلم مع آلاف المصورين</p>
                        </div>
                    </div>


                    <div className="col-md-3 col-sm-6">
                        <div className="p-4 h-100 rounded-4" style={{ backgroundColor: '#131313', border: '1px solid #222' }}>
                            <div className="mb-3 d-inline-flex align-items-center justify-content-center"
                                style={{ width: '60px', height: '60px', borderRadius: '50%', border: '1px solid #FF6B00', color: '#FF6B00', backgroundColor: 'rgba(255,107,0,0.05)' }}>
                                <i className="fa-solid fa-arrows-rotate" style={{ fontSize: '24px' }}></i>
                            </div>
                            <h5 className="fw-bold mb-2 text-white">دائماً محدث</h5>
                            <p className="small mb-0 text-secondary">أحدث الاتجاهات وأفضل الممارسات</p>
                        </div>
                    </div>

                </div>
            </div>

        </div>




        <div style={{ backgroundColor: '#0d0d0d', minHeight: '100vh', direction: 'rtl', fontFamily: 'Cairo, sans-serif' }} className="py-5 text-white">


            <div className="container text-center mb-5 mt-4">
                <span className="d-inline-block rounded-pill px-3 py-1 mb-4 fw-bold" style={{ border: '1px solid #FF6B00', color: '#FF6B00', backgroundColor: 'rgba(255, 107, 0, 0.1)', fontSize: '0.85rem' }}>
                    ● من نحن ●
                </span>
                <h1 className="display-4 fw-bold mb-4">
                    مهمتنا هي <span style={{ color: '#FF6B00' }}>الإعلام والإلهام</span>
                </h1>
                <p className="lead mx-auto mb-5" style={{ maxWidth: '700px', color: '#a0a0a0', fontSize: '1.1rem' }}>
                    مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.
                </p>

                <div className="row g-4 justify-content-center">
                    <div className="col-lg-3 col-6">
                        <div className="p-4 h-100 rounded-4 d-flex flex-column align-items-center justify-content-center" style={{ backgroundColor: '#131313', border: '1px solid #222' }}>
                            <i className="fa-solid fa-users mb-3" style={{ fontSize: '32px', color: '#FF6B00' }}></i>
                            <h3 className="fw-bold h2 mb-1" style={{ color: '#FF6B00' }}>+2 مليون</h3>
                            <p className="small mb-0 text-secondary">قارئ شهرياً</p>
                        </div>
                    </div>
                    <div className="col-lg-3 col-6">
                        <div className="p-4 h-100 rounded-4 d-flex flex-column align-items-center justify-content-center" style={{ backgroundColor: '#131313', border: '1px solid #222' }}>
                            <i className="fa-solid fa-newspaper mb-3" style={{ fontSize: '32px', color: '#FF6B00' }}></i>
                            <h3 className="fw-bold h2 mb-1" style={{ color: '#FF6B00' }}>+500</h3>
                            <p className="small mb-0 text-secondary">مقالة منشورة</p>
                        </div>
                    </div>
                    <div className="col-lg-3 col-6">
                        <div className="p-4 h-100 rounded-4 d-flex flex-column align-items-center justify-content-center" style={{ backgroundColor: '#131313', border: '1px solid #222' }}>
                            <i className="fa-solid fa-pen-nib mb-3" style={{ fontSize: '32px', color: '#FF6B00' }}></i>
                            <h3 className="fw-bold h2 mb-1" style={{ color: '#FF6B00' }}>+50</h3>
                            <p className="small mb-0 text-secondary">كاتب خبير</p>
                        </div>
                    </div>
                    <div className="col-lg-3 col-6">
                        <div className="p-4 h-100 rounded-4 d-flex flex-column align-items-center justify-content-center" style={{ backgroundColor: '#131313', border: '1px solid #222' }}>
                            <i className="fa-solid fa-layer-group mb-3" style={{ fontSize: '32px', color: '#FF6B00' }}></i>
                            <h3 className="fw-bold h2 mb-1" style={{ color: '#FF6B00' }}>+15</h3>
                            <p className="small mb-0 text-secondary">تصنيف</p>
                        </div>
                    </div>
                </div>
            </div>


            <div className="container text-center pt-5 mt-4">
                <div className="mb-5">
                    <h2 className="fw-bold h1" style={{ color: '#FF6B00' }}>| قيمنا |</h2>
                    <p className="small mt-2 text-secondary">المبادئ التي توجه كل ما نقوم بإنشائه</p>
                </div>

                <div className="row g-4">
                    <div className="col-md-3 col-sm-6">
                        <div className="p-4 h-100 rounded-4" style={{ backgroundColor: '#131313', border: '1px solid #222' }}>
                            <div className="mb-3 d-inline-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px', borderRadius: '50%', border: '1px solid #FF6B00', color: '#FF6B00', backgroundColor: 'rgba(255,107,0,0.05)' }}>
                                <i className="fa-solid fa-bullseye" style={{ fontSize: '24px' }}></i>
                            </div>
                            <h5 className="fw-bold mb-2 text-white">الجودة أولاً</h5>
                            <p className="small mb-0 text-secondary">محتوى مدروس ومكتوب بخبرة</p>
                        </div>
                    </div>
                    <div className="col-md-3 col-sm-6">
                        <div className="p-4 h-100 rounded-4" style={{ backgroundColor: '#131313', border: '1px solid #222' }}>
                            <div className="mb-3 d-inline-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px', borderRadius: '50%', border: '1px solid #FF6B00', color: '#FF6B00', backgroundColor: 'rgba(255,107,0,0.05)' }}>
                                <i className="fa-solid fa-bolt" style={{ fontSize: '24px' }}></i>
                            </div>
                            <h5 className="fw-bold mb-2 text-white">تركيز عملي</h5>
                            <p className="small mb-0 text-secondary">أمثلة واقعية يمكنك تطبيقها اليوم</p>
                        </div>
                    </div>
                    <div className="col-md-3 col-sm-6">
                        <div className="p-4 h-100 rounded-4" style={{ backgroundColor: '#131313', border: '1px solid #222' }}>
                            <div className="mb-3 d-inline-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px', borderRadius: '50%', border: '1px solid #FF6B00', color: '#FF6B00', backgroundColor: 'rgba(255,107,0,0.05)' }}>
                                <i className="fa-solid fa-handshake" style={{ fontSize: '24px' }}></i>
                            </div>
                            <h5 className="fw-bold mb-2 text-white">المجتمع</h5>
                            <p className="small mb-0 text-secondary">تعلم مع آلاف المصورين</p>
                        </div>
                    </div>
                    <div className="col-md-3 col-sm-6">
                        <div className="p-4 h-100 rounded-4" style={{ backgroundColor: '#131313', border: '1px solid #222' }}>
                            <div className="mb-3 d-inline-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px', borderRadius: '50%', border: '1px solid #FF6B00', color: '#FF6B00', backgroundColor: 'rgba(255,107,0,0.05)' }}>
                                <i className="fa-solid fa-arrows-rotate" style={{ fontSize: '24px' }}></i>
                            </div>
                            <h5 className="fw-bold mb-2 text-white">دائماً محدث</h5>
                            <p className="small mb-0 text-secondary">أحدث الاتجاهات وأفضل الممارسات</p>
                        </div>
                    </div>
                </div>
            </div>


            <div className="container text-center pt-5 mt-5 border-top border-secondary">
                <div className="mb-5 pt-4">
                    <span className="d-inline-block rounded-pill px-3 py-1 mb-3" style={{ border: '1px solid #FF6B00', color: '#FF6B00', backgroundColor: 'rgba(255, 107, 0, 0.1)', fontSize: '0.85rem' }}>
                        ● فريقنا ●
                    </span>
                    <h2 className="fw-bold h1 text-white mb-3">تعرف على كتابنا</h2>
                    <p className="small text-secondary mx-auto" style={{ maxWidth: '600px' }}>
                        فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.
                    </p>
                </div>

                <div className="row g-4 justify-content-center">
                    {teamMembers.map((member, index) => (
                        <div key={index} className="col-lg-4 col-md-6">

                            <div className="p-4 h-100 rounded-4 d-flex flex-column align-items-center" style={{ backgroundColor: '#131313', border: '1px solid #222' }}>

                                <div className="position-relative mb-3">
                                    <img
                                        src={member.avatar}
                                        alt={member.name}
                                        className="rounded-circle"
                                        style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                                    />
                                    <div className="position-absolute d-flex align-items-center justify-content-center rounded-circle"
                                        style={{ bottom: '0', right: '0', backgroundColor: '#131313', padding: '2px' }}>
                                        <i className="fa-solid fa-circle-check" style={{ color: '#FF6B00', fontSize: '1.2rem' }}></i>
                                    </div>
                                </div>

                                <h5 className="fw-bold text-white mb-1">{member.name}</h5>
                                <p className="small mb-4" style={{ color: '#FF6B00' }}>{member.role}</p>

                                <div className="d-flex gap-2 mt-auto">
                                    <a href="#" className="btn btn-sm d-flex align-items-center justify-content-center rounded-3"
                                        style={{ width: '38px', height: '38px', backgroundColor: '#1a1a1a', border: '1px solid #333', color: '#888', transition: '0.3s' }}>
                                        <i className="fa-brands fa-linkedin-in"></i>
                                    </a>
                                    <a href="#" className="btn btn-sm d-flex align-items-center justify-content-center rounded-3"
                                        style={{ width: '38px', height: '38px', backgroundColor: '#1a1a1a', border: '1px solid #333', color: '#888', transition: '0.3s' }}>
                                        <i className="fa-brands fa-github"></i>
                                    </a>
                                    <a href="#" className="btn btn-sm d-flex align-items-center justify-content-center rounded-3"
                                        style={{ width: '38px', height: '38px', backgroundColor: '#1a1a1a', border: '1px solid #333', color: '#888', transition: '0.3s' }}>
                                        <i className="fa-brands fa-x-twitter"></i>
                                    </a>
                                </div>

                            </div>

                        </div>
                    ))}
                </div>
            </div>

        </div>
    </>
}