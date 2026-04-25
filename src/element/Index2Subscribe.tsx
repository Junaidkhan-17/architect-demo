import React from 'react';

const Index2Subscribe = () => {
    return (
        <div className="row ft-subscribe-wrapper justify-content-center text-center">
            <div className="col-xl-8">
                <div className="section-head text-center style-1">
                    <h2 className="title">SUBSCRIBE TO GET LATEST NEWS ABOUT US</h2>
                    <p>We recommended you to subscribe to our newslatter, enter your email below to get daily update about us.</p>
                </div> 
                <div className="ft-subscribe style-2">
                    <form className="dzSubscribe">
                        <div className="dzSubscribeMsg"></div>
                        <div className="input-group">
                            <input name="dzEmail" required type="email" 
                                className="form-control aos-item" data-aos="fade-in" 
                                data-aos-duration="250" data-aos-delay="100" placeholder="Enter Your Email Address" 
                            />
                            <button name="submit" value="Submit" type="submit" className="btn btn-primary aos-item" data-aos="fade-right" data-aos-duration="750" data-aos-delay="100">SUBSCRIBE NOW <i className="m-l5 las la-plus"></i></button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Index2Subscribe;