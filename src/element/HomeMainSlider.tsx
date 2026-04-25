"use client"

import Image from 'next/image';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import IMAGES from '../component/theme';
import Link from 'next/link';

const HomeMainSlider = () => {
    return (
        <div className="silder-one">
            <Swiper                
                speed = {2000}
                slidesPerView={1}
                spaceBetween={0}
                loop={true}
                autoplay = {{
                    delay: 2500,
                }}                
                pagination={{
                    clickable: true,
                    el: ".swiper-pagination",
                    renderBullet(index, className) {
                      return '<span class="' + className + '">' + (index + 1) + "</span>";
                    },
                }}
                className="swiper-container main-silder-swiper"
                modules={[Autoplay, Navigation, Pagination]}
                navigation={{
                    prevEl: ".swiper-button-prev1",
                    nextEl: ".swiper-button-next1",
                }}                
            >            
                <SwiperSlide>
                    <div className="silder-img overlay-black-light">
                        <Image src={IMAGES.MainSlider1} data-swiper-parallax="30%" alt="" />
                    </div>
                    <div className="silder-content" data-swiper-parallax="-40%">
                        <div className="inner-content">
                            <h6 className="sub-title text-primary">INTERIOR DESIGN</h6>
                            <h1 className="title">WE CREAT YOUR DREAM IDEAS 
                                <span>CREATIVE</span> <span className="text-primary">ARCHITECTURE</span>
                            </h1>
                            <p className="m-b30">Quisque vel condimentum dolor, vitae luctus lacus. Integer finibus arcu non ultrices rhoncus. Sed pulvinar augue diam, sed commodo urna vehicula quis. Ut accumsan mauris vel neque tristique, ut egestas orci aliquet. Aliquam non turpis id nulla semper porta.</p>
                            <Link href="/about-us" className="btn shadow-primary btn-primary">READ MORE <i className="m-l10 fas fa-caret-right" /></Link>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="silder-img overlay-black-light">
                        <Image src={IMAGES.MainSlider2} data-swiper-parallax="30%" alt="" />
                    </div>
                    <div className="silder-content" data-swiper-parallax="-40%">
                        <div className="inner-content">
                            <h6 className="sub-title text-primary">INTERIOR DESIGN</h6>
                            <h1 className="title">WE CREAT YOUR DREAM IDEAS <span>CREATIVE</span> <span className="text-primary">ARCHITECTURE</span></h1>
                            <p className="m-b30">Quisque vel condimentum dolor, vitae luctus lacus. Integer finibus arcu non ultrices rhoncus. Sed pulvinar augue diam, sed commodo urna vehicula quis. Ut accumsan mauris vel neque tristique, ut egestas orci aliquet. Aliquam non turpis id nulla semper porta.</p>
                            <Link href="/about-us" className="btn shadow-primary btn-primary">READ MORE <i className="m-l10 fas fa-caret-right" /></Link>
                        </div>
                    </div>
                </SwiperSlide>            
                <div className="slider-one-pagination">            
                    <div className="btn-prev swiper-button-prev1 swiper-button-white c-pointer"><i className="las la-long-arrow-alt-left" />PREV</div>
                    <div className="swiper-pagination swiper-pagination-white"></div>
                    <div className="btn-next swiper-button-next1 swiper-button-white c-pointer">NEXT<i className="las la-long-arrow-alt-right" /></div>
                </div>            
                <div className="follow-info">
                    <div className="inner-info">
                        <h6 className="title text-primary">Follow Us On:</h6>
                        <ul>
                            <li><Link href="#" scroll={false}><i className="fab fa-facebook-f" /></Link></li>
                            <li><Link href="#" scroll={false}><i className="fab fa-instagram" /></Link></li>
                            <li><Link href="#" scroll={false}><i className="fab fa-twitter" /></Link></li>
                            <li><Link href="#" scroll={false}><i className="fab fa-youtube" /></Link></li>
                            <li><Link href="#" scroll={false}><i className="fab fa-dribbble" /></Link></li>
                            <li><Link href="#" scroll={false}><i className="fab fa-pinterest-p" /></Link></li>
                        </ul>
                    </div>
                </div>
            </Swiper>   
      </div>
    );
};

export default HomeMainSlider;