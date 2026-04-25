"use client"
import Link from 'next/link';
import { useEffect } from 'react';
import Index4MainSlider from '../../element/Index4MainSlider';
import ExperienceDataBlog from '../../element/ExperienceDataBlog';
import LatestWorkGallery from '../../element/LatestWorkGallery';
import ProviderBlog from '../../element/ProviderBlog';
import Index2ClientSlider from '../../element/Index2ClientSlider';
import Index2TeamSlider from '../../element/Index2TeamSlider';
import IdeasVideoBlog from '../../element/IdeasVideoBlog';
import ApproachBlog from '../../element/ApproachBlog';
import UpdateWithUs from '../../element/UpdateWithUs';
import Index2Subscribe from '../../element/Index2Subscribe';
import Index2Footer from '../../component/Index2Footer';
import Header4 from '../../component/Header4';
import ContentSidebar from '../../component/ContentSidebar';

const Index4 = () => {
    useEffect(() => {       
        const body = document.querySelector('body') as HTMLBodyElement;       
        const newColor = "color_4"
        body.setAttribute('data-color', newColor);       
        return () => {        
            body.removeAttribute('data-color');        
        }
    }, []);
    return (
        <>
            <div className="page-wraper">                
                <div className="silder-for">
                    <Index4MainSlider />
                </div>
                <Header4 />
                <ContentSidebar />
                <div className="page-content bg-white">
                    <section className="content-inner-2">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-6">
                                    <div className="section-head style-1">
                                        <h2 className="title">WE SERVE THE BEST FOR YOU</h2>
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <p>Pellentesque luctus egestas augue quis elementum. Proin ultricies sem erat, eu sollicitudin lorem feugiat in. Maecenas congue sit amet odio aliquet malesuada.</p>
                                    <Link className="btn-link style-2" href="/contact-us">CONTACT US <i className="m-l5 las la-plus" /></Link>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className="content-inner-3">
                        <div className="container">
                        <ExperienceDataBlog />
                        </div>
                    </section>
                    <section className="content-inner-2">
                        <div className="container">
                            <div className="section-head style-1 text-center">
                                <h2 className="title">OUR LATEST WORK</h2>
                            </div>
                        </div>
                        <div className="container-fluid">
                            <LatestWorkGallery />
                        </div>
                    </section>
                    <section className="content-inner overflow-hidden">
                        <div className="container">
                            <div className="section-head style-1 text-center">
                                <h2 className="title">WHAT WE PROVIDE</h2>
                            </div>
                        <ProviderBlog />
                        </div>
                    </section>
                    <section className="content-inner bg-gray" >
                        <div className="container">
                            <div className="row section-head-bx align-items-center">
                                <div className="col-md-8">
                                    <div className="section-head style-1">
                                        <h2 className="title">WHAT OUR CLIENT SAYS</h2>
                                    </div>
                                </div>
                                <div className="col-md-4 text-end">
                                    <div className="testimonial-swiper-2 m-b30">                                
                                        <div className="btn-prev swiper-button-prev3 pe-3 c-pointer"><i className="las la-long-arrow-alt-left"></i></div>
                                        <div className="btn-next swiper-button-next3 ps-3 c-pointer"><i className="las la-long-arrow-alt-right"></i></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="container">
                            <div className="row">
                                <Index2ClientSlider prvBtn="swiper-button-prev3" nextBtn="swiper-button-next3" />
                            </div>
                        </div>
                    </section>
                    <section className="content-inner">
                        <div className="container">
                            <div className="section-head style-1 text-center">
                                <h2 className="title">CREATIVE EXPERTISE</h2>
                            </div>
                            <div className="row">
                                <div className="col-lg-12 m-b30">
                                    <Index2TeamSlider />
                                </div>
                            </div>
                        </div>
                    </section>
                    <IdeasVideoBlog />
                    <section className="content-inner overflow-hidden">
                        <div className="container">
                            <ApproachBlog />
                        </div>
                    </section>
                    <section className="content-inner-3">
                        <UpdateWithUs />
                    </section>
                    <section className="">
                        <div className="container">
                            <Index2Subscribe />
                        </div>
                    </section>  
                </div>
                <Index2Footer />
            </div>
        </>
    );
};

export default Index4;