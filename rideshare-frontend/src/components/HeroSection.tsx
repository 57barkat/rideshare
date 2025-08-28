import Carousel from "react-bootstrap/Carousel";
import "bootstrap/dist/css/bootstrap.min.css"; 
import "../styles/HeroSection.css"; 

function HeroSection() {
  return (
    <div className="hero-carousel">
      <Carousel fade interval={3000}>
        <Carousel.Item>
          <img
            className="d-block w-100 carousel-img"
            src="/image1.jpg"
            alt="Build with Innovation"
          />
          <Carousel.Caption>
            <h3>Build with Innovation</h3>
            <p>Transforming ideas into powerful digital solutions tailored for your business.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100 carousel-img"
            src="/image2.jpg"
            alt="Seamless User Experience"
          />
          <Carousel.Caption>
            <h3>Seamless User Experience</h3>
            <p>Designing interfaces that are intuitive, modern, and loved by users.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100 carousel-img"
            src="/image3.jpg"
            alt="Scalable & Secure"
          />
          <Carousel.Caption>
            <h3>Scalable & Secure</h3>
            <p>Future-proof solutions with performance, reliability, and data security in mind.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100 carousel-img"
            src="/image4.jpg"
            alt="Your Vision, Our Mission"
          />
          <Carousel.Caption>
            <h3>Your Vision, Our Mission</h3>
            <p>We partner with you to bring your goals to life through technology.</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
    </div>
  );
}

export default HeroSection;
