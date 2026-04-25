"use client"

import React, { useState } from 'react';
import ModalVideo from 'react-modal-video';
import Image from 'next/image';
import Link from 'next/link';

import IMAGES from '../../component/theme';
import Pagebanner from '../../element/Pagebanner';
import BlogGridSlider from '../../element/BlogGridSlider';
import BlogSidebar from '../../element/BlogSidebar';
import Mainlayout from '../../component/Mainlayout';

const BlogLargeLeftSidebar = () => {
    const [openModal, setOpenModal] = useState<boolean>(false);
    return (
        <Mainlayout>
            <div className="page-content bg-white">		
                <div className="dz-bnr-inr style-1 overlay-white-dark" style={{backgroundImage: `url(${IMAGES.BanerImg3.src})`}}>
                    <Pagebanner maintitle='OUR BLOG' currenttitle='Large Left Sidebar' parent='Blog' />
                </div>
                <div className="content-inner">
                    <div className="container">
                        <div className='row'>
                            <div className="col-xl-4 col-lg-4 m-b30 dz-order-1">
                                <aside className="side-bar sticky-top left">
                                    <BlogSidebar />
                                </aside>
                            </div>
                            <div className="col-xl-8 col-lg-8">
                                <div className="dz-card blog-grid style-1 m-b50 aos-item" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                                    <div className="dz-media">
                                        <Link href="blog-details"><Image src={IMAGES.BlogPic1} alt="" /></Link>
                                    </div>
                                    <div className="dz-info">
                                        <div className="dz-meta">
                                            <ul>
                                                <li className="post-date">7 March 2024</li>
                                                <li className="post-user">By <Link href="#" scroll={false}>John Doe</Link></li>
                                            </ul>
                                        </div>
                                        <h3 className="dz-title"><Link href="/blog-details">Praesent pharetra congue sem, nec euismod nisi fermentum sit amet.</Link></h3>
                                        <div className="dz-post-text text">
                                            <p>Sed non sapien urna. Cras quis porta risus, vitae pulvinar nibh. In hac habitasse platea dictumst. Integer congue et enim cursus porttitor. Vestibulum mattis placerat magna, sit amet laoreet sapien.</p>
                                        </div>
                                        <Link href="/blog-details" className="btn shadow-primary icon-btn btn-primary"><i className="fas fa-caret-right" /></Link>
                                    </div>
                                </div>
                                <div className="dz-card blog-grid style-1 m-b50 aos-item" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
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
                                        <h3 className="dz-title"><Link href="/blog-details">Praesent pharetra congue sem, nec euismod nisi fermentum sit amet.</Link></h3>
                                        <div className="dz-post-text text">
                                            <p>Sed non sapien urna. Cras quis porta risus, vitae pulvinar nibh. In hac habitasse platea dictumst. Integer congue et enim cursus porttitor. Vestibulum mattis placerat magna, sit amet laoreet sapien.</p>
                                        </div>
                                        <Link href="/blog-details" className="btn shadow-primary icon-btn btn-primary"><i className="fas fa-caret-right" /></Link>
                                    </div>
                                </div>
                                <div className="dz-card blog-grid style-1 m-b50 post-video aos-item" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                                    <div className="dz-media">
                                        <Link href="#" scroll={false} onClick={() => setOpenModal(true)} >
                                            <Image src={IMAGES.BlogPic3} alt="" />
                                            <div className="post-video-icon fa fa-play"></div>
                                        </Link>
                                    </div>
                                    <div className="dz-info">
                                        <div className="dz-meta">
                                            <ul>
                                                <li className="post-date">7 March 2024</li>
                                                <li className="post-user">By <Link href="#">John Doe</Link></li>
                                            </ul>
                                        </div>
                                        <h3 className="dz-title"><Link href="/blog-details">Praesent pharetra congue sem, nec euismod nisi fermentum sit amet.</Link></h3>
                                        <div className="dz-post-text text">
                                            <p>Sed non sapien urna. Cras quis porta risus, vitae pulvinar nibh. In hac habitasse platea dictumst. Integer congue et enim cursus porttitor. Vestibulum mattis placerat magna, sit amet laoreet sapien.</p>
                                        </div>
                                        <Link href="/blog-details" className="btn shadow-primary icon-btn btn-primary"><i className="fas fa-caret-right" /></Link>
                                    </div>
                                </div>
                                <div className="dz-card blog-grid style-1 m-b50 aos-item" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                                    <div className="dz-info">
                                        <div className="dz-meta">
                                            <ul>
                                                <li className="post-date">7 March 2024</li>
                                                <li className="post-user">By <Link  href="#" scroll={false}>John Doe</Link></li>
                                            </ul>
                                        </div>
                                        <h3 className="dz-title"><Link href="/blog-details">“ Praesent pharetra congue sem, nec euismod nisi fermentum sit amet ” </Link></h3>
                                        <div className="dz-post-text text">
                                            <p>Sed non sapien urna. Cras quis porta risus, vitae pulvinar nibh. In hac habitasse platea dictumst. Integer congue et enim cursus porttitor. Vestibulum mattis placerat magna, sit amet laoreet sapien.</p>
                                        </div>
                                        <Link href="/blog-details" className="btn shadow-primary icon-btn btn-primary"><i className="fas fa-caret-right" /></Link>
                                    </div>
                                </div>
                                <nav aria-label="Blog Pagination">
                                    <ul className="pagination text-center m-b30">
                                        <li className="page-item"><Link  className="page-link prev" href="#" scroll={false}><i className="la la-angle-left" /></Link></li>
                                        <li className="page-item"><Link  className="page-link active" href="#" scroll={false}>1</Link></li>
                                        <li className="page-item"><Link className="page-link" href="#" scroll={false}>2</Link></li>
                                        <li className="page-item"><Link  className="page-link" href="#" scroll={false}>3</Link></li>
                                        <li className="page-item"><Link  className="page-link next" href="#" scroll={false}><i className="la la-angle-right" /></Link></li>
                                    </ul>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
                <ModalVideo channel='youtube'             
                    isOpen={openModal} videoId="4UdeL0kdMMs" onClose={() => setOpenModal(false)} 
                />
            </div>
        </Mainlayout>
    );
};

export default BlogLargeLeftSidebar;