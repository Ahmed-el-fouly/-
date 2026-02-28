import React from 'react'
import { Link } from 'react-router-dom' 

export default function Footer() {
    return <>

       <footer className="text-white pt-5 pb-3 w-100" >
            <div className="container">
                <div className="row gy-4">

                  
                    <div className="col-lg-3 col-md-6">
                        <h5 className="mb-4 pb-1 border-end border-primary border-4 pe-2">ابقى على اطلاع</h5>
                        <p className="text-secondary small">اشترك للحصول على أحدث المقالات والتحديثات.</p>
                        <div className="d-flex flex-column gap-2 mt-3">
                            <input
                                type="email"
                                className="form-control bg-dark text-white border-secondary"
                                placeholder="أدخل بريدك الإلكتروني"
                            />
                            <button className="btn btn-primary w-100 fw-bold" style={{ backgroundColor: '#ff6b00', border: 'none' }}>
                                اشترك
                            </button>
                        </div>
                    </div>

             
                    <div className="col-lg-2 col-md-6 offset-lg-1">
                        <h5 className="mb-4 pb-1 border-end border-primary border-4 pe-2">التصنيفات</h5>
                        <ul className="list-unstyled small lh-lg">
                            <li><Link to="/Blog" className="text-secondary text-decoration-none hover-orange cursor-pointer">إضاءة</Link></li>
                            <li><Link to="/Blog" className="text-secondary text-decoration-none hover-orange cursor-pointer">بورتريه</Link></li>
                            <li><Link to="/Blog" className="text-secondary text-decoration-none hover-orange cursor-pointer">مناظر طبيعية</Link></li>
                            <li><Link to="/Blog" className="text-secondary text-decoration-none hover-orange cursor-pointer">تقنيات</Link></li>
                        </ul>
                    </div>

                  
                    <div className="col-lg-2 col-md-6">
                        <h5 className="mb-4 pb-1 border-end border-primary border-4 pe-2">استكشف</h5>
                        <ul className="list-unstyled small lh-lg">
                         
                            <li><Link to="/" className="text-secondary text-decoration-none hover-orange cursor-pointer">الرئيسية</Link></li>
                            <li><Link to="/Blog" className="text-secondary text-decoration-none hover-orange cursor-pointer">المدونة</Link></li>
                            <li><Link to="/About" className="text-secondary text-decoration-none hover-orange cursor-pointer">من نحن</Link></li>
                        </ul>
                    </div>

                   
                    <div className="col-lg-4 col-md-6 text-lg-start">
                        <div className="d-flex align-items-center gap-2 mb-3 justify-content-lg-end">
                            <h2 className="h4 mb-0 fw-bold">عدسة</h2>
                            <div className="bg-primary rounded p-2 d-inline-block" style={{ backgroundColor: '#ff6b00 !important' }}>
                                <span className="fw-bold text-white">ع</span>
                            </div>
                        </div>
                        <p className="text-secondary small text-lg-end">
                            مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.
                        </p>
                        <div className="d-flex gap-3 justify-content-lg-end opacity-50">
                         
                            <span>𝕏</span> <span>Github</span> <span>Linkedin</span>
                        </div>
                    </div>

                </div>

               
                <hr className="mt-5 border-secondary opacity-25" />
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-center small text-secondary">
                    <p className="mb-0">© 2026 عدسة. صنع بكل ❤️ جميع الحقوق محفوظة.</p>
                    <div className="d-flex gap-4">
                        <span>سياسة الخصوصية</span>
                        <span>شروط الخدمة</span>
                    </div>
                </div>
            </div>

         
            <style>{`
        .hover-orange:hover { color: #ff6b00 !important; cursor: pointer; transition: 0.3s; }
        .rtl { font-family: 'Cairo', sans-serif; }
      `}</style>
        </footer>

    </>
}