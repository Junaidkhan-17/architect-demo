import Link from "next/link";
import IMAGES from "../component/theme";
import LightGallery from 'lightgallery/react';
import lgThumbnail from 'lightgallery/plugins/thumbnail';
import lgZoom from 'lightgallery/plugins/zoom';
import Image from "next/image";


const galleryBlogData = [
    {id: 1, title:'Public Cafe Design', image: IMAGES.FilterPic1},
    {id: 2, title:'Interior Design', image: IMAGES.FilterPic2},
    {id: 3, title:'Floor Plan Design', image: IMAGES.FilterPic3},
    {id: 4, title:'Construction', image: IMAGES.FilterPic4},
    {id: 5, title:'Furniture Production', image: IMAGES.FilterPic5},
    {id: 6, title:'Architecture Design', image: IMAGES.FilterPic6},
    {id: 7, title:'Floor Plan Design', image: IMAGES.FilterPic7},
    {id: 8, title:'Interior Design', image: IMAGES.FilterPic8},
];


const Index5LatestGallery = () => {    
    return (
        <>
            <div className="container">
				<div className="row section-head-bx align-items-center">
					<div className="col-lg-7 col-md-6 col-sm-12">
						<div className="section-head style-2">
							<h2 className="title">Our Latest <span className="text-primary">Work</span></h2>
						</div>
					</div>
					<div className="col-lg-5 col-md-6 col-sm-12 ">
						<Link href="/blog-details" className="view-more-btn ms-auto">
							<span className="text">View More Product</span>
							<span className="line"></span>
							<span className="btn-icon bg-primary"><i className="las la-long-arrow-alt-right"/></span>
						</Link>
					</div>
				</div>
				<div className="site-filters style-3 clearfix">
					<ul className="filter-isotope" data-toggle="buttons">
						<li className="btn active">
							<input type="radio" />
							<Link href="#" scroll={false}>All</Link> 
						</li>
						<li data-filter=".architecture" className="btn">
							<input type="radio" />
							<Link href="#" scroll={false}>Architecture</Link> 
						</li>
						<li data-filter=".interior_design" className="btn">
							<input type="radio" />
							<Link href="#" scroll={false}>Interior Design</Link> 
						</li>
						<li data-filter=".construction" className="btn">
							<input type="radio" />
							<Link href="#" scroll={false}>Construction</Link> 
						</li>
					</ul>
				</div>
			</div>
			<div className="clearfix">
				 <LightGallery
					selector={'.lightimg'}
					speed={500}
					plugins={[lgThumbnail, lgZoom]}
				>
					<ul id="Isotope"  className="row spno lightgallery">
						{galleryBlogData.map((item, index)=>(
							<li className="card-container col-xl-3 col-md-6 col-sm-6 architecture m-b10 " key={index}>
								<div className="dz-box overlay style-3">
									<div className="dz-media" style={{backgroundImage: `url(${item.image.src})`}}>
										<span data-exthumbimage={item.image.src} data-src={item.image.src} className="view-btn lightimg" title="Architecture">
											<Image src={item.image}  alt={item.title} className="d-none " />
										</span>
									</div>
									<div className="dz-info">
										<h6 className="title"><Link href="#" scroll={false}>{item.title}</Link></h6>
									</div>
								</div>
							</li>
						))}					
					</ul>
				</LightGallery>
			</div>   
        </>
    );
};

export default Index5LatestGallery;