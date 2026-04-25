import React from 'react';
import IMAGES from '../component/theme';

const Index6Subscribe = () => {
    return (
        <section className="clearfix">
			<div className="container-fluid">
				<div className="subscrible-bx style-1 content-inner" style={{backgroundImage:`url(${IMAGES.BackBgImg6.src})`}}>
					<div className="container">
						<div className="row ft-subscribe-wrapper justify-content-center text-center">
							<div className="col-xl-8 overflow-hidden">
								<div className="section-head text-center style-1">
									<h2 className="title">SUBSCRIBE TO GET LATEST NEWS ABOUT US</h2>
								</div> 
								<div className="ft-subscribe m-b30">
									<form className="dzSubscribe">
										<div className="dzSubscribeMsg"></div>
										<div className="input-group">
											<input name="dzEmail" required type="email" className="form-control aos-item" data-aos="fade-in" data-aos-duration="250" data-aos-delay="100" placeholder="Enter Your Email Address" />				
											<button name="submit" value="Submit" type="submit" className="btn btn-primary style-1">View All Post</button>
											<button name="submit" value="Submit" type="submit" className="btn btn-primary style-2">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="19" height="18" fill="none">
                                                    <g clipPath="url(#A)"><path d="M.746 17.179c-.148.68.374.967.858.75l16.365-8.391h.002c.195-.11.308-.308.308-.537s-.113-.428-.308-.538h-.002L1.604.071C1.12-.146.598.142.746.822L2.25 7.521 10.792 9 2.25 10.479.746 17.179z" fill="#fff"/></g><defs><clipPath id="A"><path fill="#fff" transform="translate(.5)" d="M0 0h18v18H0z"/></clipPath></defs>
                                                </svg>
                                            </button>
										</div>
									</form>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
    );
};

export default Index6Subscribe;