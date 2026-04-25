"use client"
import Image from 'next/image';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import IMAGES from '../component/theme';
import Link from 'next/link';

const sliderData = [
    {title:'Ingenious Ways You Can Do  With Construction.', image:IMAGES.BlogGridPic4},
    {title:'Integer vestibulum rutrum aliquet cras rutrum.', image:IMAGES.BlogGridPic6},
    {title:'Ingenious Ways You Can Do cras rutrum', image:IMAGES.BlogGridPic5},
];

const Index5BlogSlider = () => {
    return (
        <Swiper                   
            speed = {1500}
            slidesPerView={2}
            spaceBetween={25}
            loop={true}
            autoplay = {{
                delay: 2000,
            }}                
            className="swiper-container blog-swiper-2"
            modules={[Autoplay]}            
            breakpoints={{
                1280: {
					slidesPerView: 2,
				},
				1024: {
					slidesPerView: 1.5,
				},
				991: {
					slidesPerView:1.2,
				},
				767: {
					slidesPerView: 1,
				},
				600: {
					slidesPerView: 1,
				},
				360: {
					slidesPerView: 1,
				},
            }}  
        
        >
           {sliderData.map((item, index)=>(
                <SwiperSlide key={index}>
                    <div className="dz-card blog-grid style-3 aos-item overlay-shine" >
                        <div className="dz-media">
                            <Link href="/blog-details"><Image src={item.image} alt="" /></Link>
                        </div>
                        <div className="dz-info">
                            <div className="dz-meta">
                                <ul>
                                    <li className="post-btn"><Link href="/blog-details" className="btn  btn-primary">Bussiness</Link></li>
                                    <li className="post-date"><span><i className="far fa-clock text-primary" /></span>Mar 20,2024</li>
                                    <li className="post-user"><Link href="#" scroll={false}><span><i className="far fa-comment text-primary" /></span>1947</Link></li>
                                </ul>
                            </div>
                            <h5 className="dz-title"><Link href="/blog-details">{item.title}</Link></h5>
                            <div className="text">
                                <p>Lorem Ipsum is simply dummy text Lorem Ipsum is simply dummy text of the printing and typesetting. of the printing and typesetting.</p>
                            </div>
                            <Link href="/blog-details" className="btn shadow-primary icon-btn btn-primary"><i className="las la-long-arrow-alt-right" /></Link>
                        </div>																			
                    </div>
                </SwiperSlide>
           ))}   
        </Swiper>
    );
};

export default Index5BlogSlider;