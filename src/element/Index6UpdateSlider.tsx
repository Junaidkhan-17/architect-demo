"use client"
import Image from 'next/image';
import Link from 'next/link';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import IMAGES from '../component/theme';


const updateDatablog = [
    {title:'Ingenious Ways You Can Do  With Construction.', image: IMAGES.BlogGridPic7},
    {title:'Maxime rhoncus aliquet sint eu accusantium illum.', image: IMAGES.BlogGridPic8},
    {title:'Ingenious Ways You Can Do  With Construction.', image: IMAGES.BlogGridPic7},
    {title:'Maxime rhoncus aliquet sint eu accusantium illum.', image: IMAGES.BlogGridPic9},
];

const Index6UpdateSlider = () => {
    return (
        <Swiper                   
            speed = {1500}
            slidesPerView={3}
            spaceBetween={30}
            loop={true}
            autoplay = {{
                delay: 2500,
            }}                
            className="swiper-container blog-swiper-3"
            modules={[Autoplay]}            
            breakpoints={{
                1191: {
					slidesPerView: 3,
				},
				991: {
					slidesPerView: 2,
				},
				767: {
					slidesPerView: 1.5,
				},
				600: {
					slidesPerView: 1.2,
				},
				360: {
					slidesPerView: 1,
				},
            }}             
        >
            {updateDatablog.map((item,ind)=>(
                <SwiperSlide key={ind}>
                    <div className="dz-card blog-grid style-4 overlay-shine"
                        
                    >
                        <h5 className="dz-title"><Link href="/blog-details">{item.title}</Link></h5>	
                        <div className="dz-media">
                            <Link href="/blog-details"><Image src={item.image} alt="" /></Link>
                            <div className="dz-meta">
                                <ul>
                                    <li className="post-btn"><Link href="/blog-details" className="btn  btn-primary">Bussiness</Link></li>
                                    <li className="post-date"><span><i className="far fa-clock text-primary" /></span>March 20, 2024</li>
                                    <li className="post-user"><Link href="#" scroll={false}><span><i className="far fa-comment text-primary" /></span>1947</Link></li>
                                </ul>
                            </div>	
                        </div>
                        <div className="dz-info">
                            <div className="text">
                                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                            </div>
                            <Link href="/blog-details" className="btn shadow-primary icon-btn btn-primary"><i className="las la-long-arrow-alt-right" /></Link>
                        </div>																			
                    </div>
                </SwiperSlide>
            ))}               
            
        </Swiper>
    );
};

export default Index6UpdateSlider;