"use client"

import Image from 'next/image';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Link from 'next/link';
import IMAGES from '../component/theme';


const Home2MainSlider = () => {
    return (
        <Swiper                
            speed = {2000}
            slidesPerView={1}
            spaceBetween={0}
            loop={true}
            autoplay = {{
                delay: 2500,
            }}  
            className="swiper-container main-silder-swiper-2 "
            modules={[Autoplay]}                           
        >  
            <SwiperSlide>
                <div className="dz-slide-item">
                    <div className="silder-content line-img" >
                        <div className="inner-content">
                            <h6 className="sub-title text-primary">INTERIOR DESIGN</h6>
                            <h1 className="title">Creative Concepts
                                <span className="text-primary">Interior Design</span>
                            </h1>
                            <p className="m-b30">Morbi pharetra fermentum facilisis. Aenean eleifend quam ante, at luctus turpis rhoncus quis. Quisque in est luctus, blandit lorem quis, placerat augue.</p>
                            <Link href="/about-us" className="btn shadow-primary btn-primary m-r30 m-b10">READ MORE <i className="m-l5 las la-plus" /></Link>
                            <Link href="/contact-us" className="btn btn-outline-primary shadow-none m-b10">CONTACT US <i className="m-l5 las la-plus" /></Link>
                        </div>
                    </div>
                    <div className="silder-img overlay-black-light">
                        <Image src={IMAGES.SliderPic2}  alt="" />
                    </div>
                </div>
            </SwiperSlide>            
            <SwiperSlide>
                <div className="dz-slide-item">
                    <div className="silder-content line-img">
                        <div className="inner-content">
                            <h6 className="sub-title text-primary">INTERIOR DESIGN</h6>
                            <h1 className="title">WE CREAT YOUR <span className="text-primary">DREAM IDEAS</span></h1>
                            <p className="m-b30">Quisque vel condimentum dolor, vitae luctus lacus. Integer finibus arcu non ultrices rhoncus. Sed pulvinar augue diam, sed commodo urna vehicula quis. Ut accumsan mauris vel neque tristique, ut egestas orci aliquet. Aliquam non turpis id nulla semper porta.</p>
                            <Link href="/about-us" className="btn shadow-primary btn-primary m-r30 m-b10">READ MORE <i className="m-l5 las la-plus" /></Link>
                            <Link href="/contact-us" className="btn btn-outline-primary shadow-none m-b10">CONTACT US <i className="m-l5 las la-plus" /></Link>
                        </div>
                    </div>
                    <div className="silder-img overlay-black-light">
                        <Image src={IMAGES.SliderPic3}  alt="" />
                    </div>
                </div>
            </SwiperSlide>            
        </Swiper>
    );
};

export default Home2MainSlider;