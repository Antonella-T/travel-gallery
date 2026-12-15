import '../styles/components/heroBanner.scss';
import banner from '../assets/illustrations/banner.webp';
import { ArrowLeft } from 'lucide-react';

function HeroBanner() {
    return (
        <>
            <section className="hero-banner container">
                <div className="hero-banner__navigation">
                    <a href="#" className="hero-banner__btn">
                        <ArrowLeft size={18} strokeWidth={1.5} aria-hidden="true" />
                        Back to portfolio
                    </a>
                </div>

                <div className="hero-banner__content">
                    <div className="hero-banner__text">
                        <h1>My Travel Gallery</h1>
                        <p>A collection of photos from my travels around the world.</p>
                    </div>

                    <div className="hero-banner__img">
                        <img src={banner} alt=""/>
                    </div>
                </div>
            </section>
        </>
    )
}

export default HeroBanner
