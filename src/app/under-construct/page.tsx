import Image from 'next/image';
import React from 'react';
import IMAGES from '../../component/theme';
import Link  from 'next/link';

const UnderConstruct = () => {
    return (
        <div className="under-construct">
            <div className="inner-box">
                <div className="logo-header logo-dark">
                    <Link href="/" ><Image src={IMAGES.logo} alt="" /></Link>
                </div>	
                <div className="dz-content">
                <h2 className="dz-title">SITE IS DOWN <br/>FOR <span className="text-primary">MAINTENANCE</span></h2>
                    <p>This is the Technical Problems Page.<br/> Or any other page.</p>
                </div>
            </div>
        </div>
    );
};

export default UnderConstruct;