import Pagebanner from '../../element/Pagebanner';
import IMAGES from '../../component/theme';
import BlogSidebar from '../../element/BlogSidebar';
import Image from 'next/image';
import BlogGridSlider from '../../element/BlogGridSlider';
import Link from 'next/link';
import Mainlayout from '../../component/Mainlayout';

const BlogListLeftSidebar = () => {
    return (
        <Mainlayout>
            <div className="page-content bg-white">
                    <div className="dz-bnr-inr style-1 overlay-white-dark" style={{backgroundImage: `url(${IMAGES.BanerImg3.src})`}}>
                        <Pagebanner maintitle='OUR BLOG' currenttitle='List left Sidebar' parent="Blog" />
                    </div>
                    <div className="content-inner">
                        <div className="container">
                            <div className="row">
                                <div className="col-xl-4 col-lg-4 m-b30 dz-order-1">
                                    <aside className="side-bar sticky-top left">
                                        <BlogSidebar />
                                    </aside>
                                </div>
                                <div className="col-xl-8 col-lg-8">
                                    <div className="dz-card blog-half style-1 m-b50 aos-item" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                                        <div className="dz-media">
                                            <Link href="#" scroll={false}><Image src={IMAGES.BlogPic1} alt="" /></Link>
                                        </div>
                                        <div className="dz-info">
                                            <div className="dz-meta">
                                                <ul>
                                                    <li className="post-date">7 March 2024</li>
                                                    <li className="post-user">By <Link href="#" scroll={false}>John Doe</Link></li>
                                                </ul>
                                            </div>
                                            <h3 className="dz-title"><Link href="#" scroll={false}>Praesent pharetra congue sem, nec euismod nisi.</Link></h3>
                                            <div className="dz-post-text text">
                                                <p>Sed non sapien urna. Cras quis porta risus, vitae pulvinar nibh. In hac habitasse platea dictumst.</p>
                                            </div>
                                            <Link href="#" scroll={false} className="btn shadow-primary icon-btn btn-primary"><i className="fas fa-caret-right"></i></Link>
                                        </div>
                                    </div>
                                    <div className="dz-card blog-half style-1 m-b50 aos-item" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                                        <div className="dz-media">
                                            <BlogGridSlider />
                                        </div>
                                        <div className="dz-info">
                                            <div className="dz-meta">
                                                <ul>
                                                    <li className="post-date">7 March 2024</li>
                                                    <li className="post-user">By <Link href="#" scroll={false}>John Doe</Link></li>
                                                </ul>
                                            </div>
                                            <h3 className="dz-title"><Link href="#" scroll={false}>Praesent pharetra congue sem, nec euismod nisi.</Link></h3>
                                            <div className="dz-post-text text">
                                                <p>Sed non sapien urna. Cras quis porta risus, vitae pulvinar nibh. In hac habitasse platea dictumst.</p>
                                            </div>
                                            <Link href="#" scroll={false} className="btn shadow-primary icon-btn btn-primary"><i className="fas fa-caret-right"></i></Link>
                                        </div>
                                    </div>
                                    <div className="dz-card blog-half style-1 m-b50 post-video aos-item" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                                        <div className="dz-media">
                                            <Link href="#" scroll={false}>
                                                <Image src={IMAGES.BlogPic3} alt="" />
                                                <div className="post-video-icon fa fa-play"></div>
                                            </Link>
                                        </div>
                                        <div className="dz-info">
                                            <div className="dz-meta">
                                                <ul>
                                                    <li className="post-date">7 March 2024</li>
                                                    <li className="post-user">By <Link href="#" scroll={false}>John Doe</Link></li>
                                                </ul>
                                            </div>
                                            <h3 className="dz-title"><Link href="#" scroll={false}>Praesent pharetra congue sem, nec euismod nisi.</Link></h3>
                                            <div className="dz-post-text text">
                                                <p>Sed non sapien urna. Cras quis porta risus, vitae pulvinar nibh. In hac habitasse platea dictumst.</p>
                                            </div>
                                            <Link href="#" scroll={false} className="btn shadow-primary icon-btn btn-primary"><i className="fas fa-caret-right"></i></Link>
                                        </div>
                                    </div>
                                    <div className="dz-card blog-half style-1 m-b50 aos-item" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                                        <div className="dz-info">
                                            <div className="dz-meta">
                                                <ul>
                                                    <li className="post-date">7 March 2024</li>
                                                    <li className="post-user">By <Link href="#" scroll={false}>John Doe</Link></li>
                                                </ul>
                                            </div>
                                            <h3 className="dz-title"><Link href="#" scroll={false}>“ Praesent pharetra congue sem, nec euismod nisi fermentum sit amet ” </Link></h3>
                                            <div className="dz-post-text text">
                                                <p>Sed non sapien urna. Cras quis porta risus, vitae pulvinar nibh. In hac habitasse platea dictumst. Integer congue et enim cursus porttitor. Vestibulum mattis placerat magna, sit amet laoreet sapien.</p>
                                            </div>
                                            <Link href="#" scroll={false} className="btn shadow-primary icon-btn btn-primary"><i className="fas fa-caret-right"></i></Link>
                                        </div>
                                    </div>
                                    <div className="dz-card blog-half style-1 m-b50 aos-item" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                                        <div className="dz-media">
                                            <Link href="#" scroll={false}><Image src={IMAGES.BlogPic2} alt="" /></Link>
                                        </div>
                                        <div className="dz-info">
                                            <div className="dz-meta">
                                                <ul>
                                                    <li className="post-date">7 March 2024</li>
                                                    <li className="post-user">By <Link href="#" scroll={false}>John Doe</Link></li>
                                                </ul>
                                            </div>
                                            <h3 className="dz-title"><Link href="#" scroll={false}>Praesent pharetra congue sem, nec euismod nisi.</Link></h3>
                                            <div className="dz-post-text text">
                                                <p>Sed non sapien urna. Cras quis porta risus, vitae pulvinar nibh. In hac habitasse platea dictumst.</p>
                                            </div>
                                            <Link href="#" scroll={false} className="btn shadow-primary icon-btn btn-primary"><i className="fas fa-caret-right"></i></Link>
                                        </div>
                                    </div>
                                    <nav aria-label="Blog Pagination">
                                        <ul className="pagination text-center m-b30">
                                            <li className="page-item"><Link className="page-link prev" href="#" scroll={false}><i className="la la-angle-left"></i></Link></li>
                                            <li className="page-item"><Link className="page-link active" href="#" scroll={false}>1</Link></li>
                                            <li className="page-item"><Link className="page-link" href="#" scroll={false}>2</Link></li>
                                            <li className="page-item"><Link className="page-link" href="#" scroll={false}>3</Link></li>
                                            <li className="page-item"><Link className="page-link next" href="#" scroll={false}><i className="la la-angle-right"></i></Link></li>
                                        </ul>
                                    </nav>
                                </div>
                            </div>
                        </div>
                    </div>
            </div>
        </Mainlayout>
    );
};

export default BlogListLeftSidebar;