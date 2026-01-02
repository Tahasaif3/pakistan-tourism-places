import { useEffect, useState } from 'react'
import { 
  Phone, 
  Mail, 
  Facebook, 
  Twitter, 
  Instagram, 
  Lock, 
  Search, 
  ChevronDown 
} from 'lucide-react'
import './App.css'

function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 100
      setScrolled(isScrolled)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-top">
          <div className="container">
            <div className="header-contact">
              <span className="phone">
                <Phone size={16} />
                +92 321 410 6223
              </span>
              <span className="email">
                <Mail size={16} />
                info@pakistantravelplaces.com
              </span>
            </div>
            <div className="header-right">
              <div className="social-icons">
                <a href="#" className="social-icon" aria-label="Facebook">
                  <Facebook size={18} />
                </a>
                <a href="#" className="social-icon" aria-label="Twitter">
                  <Twitter size={18} />
                </a>
                <a href="#" className="social-icon" aria-label="Instagram">
                  <Instagram size={18} />
                </a>
              </div>
              <button className="login-btn">
                <Lock size={16} />
                Login
              </button>
            </div>
          </div>
        </div>
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
          <div className="container">
            <div className="logo">
              <img src="/uploads/2025/12/logo-2.png" alt="Pakistan Travel Places" className="logo-img" />
            </div>
            <ul className="nav-menu">
              <li><a href="#home" className="active">Home</a></li>
              <li><a href="#destinations">Destinations</a></li>
              <li><a href="#packages">Packages</a></li>
              <li className="dropdown">
                <a href="#honeymoon">
                  Honeymoon Tours 
                  <ChevronDown size={16} />
                </a>
                <ul className="dropdown-menu">
                  <li><a href="#economics">Economics</a></li>
                  <li><a href="#standard">Standard</a></li>
                  <li><a href="#luxury">Luxury</a></li>
                </ul>
              </li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
              <li>
                <a href="#search" className="search-link" aria-label="Search">
                  <Search size={20} />
                </a>
              </li>
            </ul>
      </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home" style={{backgroundImage: 'url(/uploads/2025/12/new-banner.jpg)'}}>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <p className="hero-subtitle">OPEN YOUR EYES TO</p>
          <h1 className="hero-title">SHANGRI LA</h1>
          <h2 className="hero-subtitle-large">The hidden World</h2>
          <div className="hero-buttons">
            <button className="btn-call-now">
              <span className="btn-icon"></span>
              Call Now
            </button>
            <button className="btn-whatsapp">
              <span className="btn-icon"></span>
              Whatsapp
        </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <img src="/uploads/2025/12/Destinations-1.png" alt="50+ Destinations" />
              </div>
              <h3>50+ DESTINATIONS</h3>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <img src="/uploads/2025/12/Best-Price-Guaranteed-1.png" alt="Best Price Guarantee" />
              </div>
              <h3>BEST PRICE GUARANTEE</h3>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <img src="/uploads/2025/12/Super-Fast-Booking-1.png" alt="Super Fast Booking" />
              </div>
              <h3>SUPER FAST BOOKING</h3>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <img src="/uploads/2025/12/100-Customer-Satisfaction-1.png" alt="Eco Friendly Tourism" />
              </div>
              <h3>ECO FRIENDLY TOURISM</h3>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="container">
          <h2 className="section-title">Pakistan's Leading Tourism Company</h2>
          <p className="section-description">
            Discover breathtaking and amazing Pakistan with one of the best Travel and Tourism Company of Pakistan. 
            We are offering valued touristy plans with complete travel services in affordable tour packages from Lahore, 
            Islamabad and Karachi. Our tour managers and guides organize thrilling and audacious journeys to bring 
            unforgettable holidays happening. So, pack your bags and travel with Pakistan Travel Places (PTP) to turn 
            your travel dreams into reality.
          </p>
        </div>
      </section>

      {/* Tour Packages Section */}
      <section className="tour-packages" id="packages">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Pakistan Northern Areas Tour Packages</h2>
            <a href="#all-packages" className="view-all-link">/View All Packages</a>
          </div>
          <p className="section-intro">
            Planning a trip? Then allow us to be the reliable companion of your journey. We provide economical Pakistan 
            tour packages from Lahore and Islamabad. Northern areas destinations of Pakistan are thought-considered as 
            heaven for the tourists. Pakistan is multicultural and multi-season Country. A place that's legendary for 
            streams, snow peaks, made inexperienced dells and social places of unimaginable regard. Our Pakistan tourism 
            Company is offering comfortable travel and luxurious stay services to visit the best places of Pakistan.
          </p>
          <p className="section-intro">
            Famous destination of Pakistan northern areas tour Packages includes:
          </p>
        </div>
      </section>

      {/* Upcoming Tours Section */}
      <section className="upcoming-tours">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Upcoming tours</h2>
            <a href="#all-upcoming" className="view-all-link">/View All Upcoming Packages</a>
          </div>
          <div className="tours-grid">
            <div className="tour-card">
              <div className="tour-image">
                <img src="/uploads/2020/01/sawat-valley-700x450.jpg" alt="3 Days Snow Trip to Malam Jabba" />
              </div>
              <div className="tour-content">
                <h3>3 Days Snow Trip to Malam Jabba, Bahrain, Kalam Swat Valley</h3>
                <div className="tour-price">
                  <span className="old-price">Rs11,500</span>
                  <span className="new-price">Rs10,500</span>
                </div>
                <div className="tour-details">
                  <p><strong>3 Days</strong></p>
                  <p>Availability : December - February</p>
                  <p>Lahore - Islamabad</p>
                  <p>Malam Jabba, Kalam, Swat Valley</p>
                  <p>Min Age : 12+</p>
                </div>
              </div>
            </div>
            <div className="tour-card">
              <div className="tour-image">
                <img src="/uploads/2025/12/Hunza-PTP-700x450.jpg" alt="Luxury Autumn Tour to Hunza" />
              </div>
              <div className="tour-content">
                <h3>Luxury Autumn Tour to Hunza</h3>
                <div className="tour-price">
                  <span className="old-price">Rs23,000</span>
                  <span className="new-price">Rs22,000</span>
                </div>
                <div className="tour-details">
                  <p><strong>5 Days</strong></p>
                  <p>Availability : October - December</p>
                  <p>Lahore - Islamabad</p>
                  <p>Hunza</p>
                  <p>Min Age : 12+</p>
                </div>
              </div>
            </div>
            <div className="tour-card">
              <div className="tour-image">
                <img src="/uploads/2025/12/Hunza-PTP-700x450.jpg" alt="Cherry Blossom Trip to Hunza Valley" />
              </div>
              <div className="tour-content">
                <h3>Cherry Blossom Trip to Hunza Valley</h3>
                <div className="tour-price">
                  <span className="new-price">Rs17,500</span>
                </div>
                <div className="tour-details">
                  <p><strong>5 Days</strong></p>
                  <p>Availability : March - April</p>
                  <p>Lahore - Islamabad</p>
                  <p>Hunza Valley & Khunjrab Pass</p>
                  <p>Min Age : 12+</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Request Quote Section */}
      <section className="quote-section">
        <div className="container">
          <h2 className="section-title">Request a Quote</h2>
          <div className="quote-buttons">
            <button className="quote-btn">Corporate Tours</button>
            <button className="quote-btn">Family Tours</button>
          </div>
        </div>
      </section>

      {/* Popular Tour Packages */}
      <section className="popular-tours">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Popular Tour Packages</h2>
            <a href="#all-packages" className="view-all-link">/View All Packages</a>
          </div>
          <div className="tours-grid">
            <div className="tour-card">
              <div className="tour-image">
                <img src="/uploads/2019/11/Taobut-PTP-700x450.jpg" alt="3 Days Trip to Neelam Valley Taobat" />
              </div>
              <div className="tour-content">
                <h3>3 Days Trip to Neelam Valley Taobat (Kashmir)</h3>
                <div className="tour-price">
                  <span className="new-price">Rs10,500</span>
                </div>
                <div className="tour-details">
                  <p><strong>3 days</strong></p>
                  <p>Availability : April - September</p>
                  <p>Lahore - Islamabad</p>
                </div>
              </div>
            </div>
            <div className="tour-card">
              <div className="tour-image">
                <img src="/uploads/2018/11/ratti-gali-lake-azad-700x450.jpg" alt="3 Days Camping Trip to Ratti Gali Lake" />
              </div>
              <div className="tour-content">
                <h3>3 Days Camping Trip to Ratti Gali Lake (Kashmir)</h3>
                <div className="tour-price">
                  <span className="new-price">Rs11,500</span>
                </div>
                <div className="tour-details">
                  <p><strong>3 Days</strong></p>
                  <p>Availability : May - October</p>
                  <p>Lahore - Islamabad</p>
                </div>
              </div>
            </div>
            <div className="tour-card">
              <div className="tour-image">
                <img src="/uploads/2018/11/Siri-Paye-Meadows-700x450.jpg" alt="2 Days Trip to Shogran, Siri Paye Meadows" />
              </div>
              <div className="tour-content">
                <h3>2 Days Trip to Shogran, Siri Paye Meadows</h3>
                <div className="tour-price">
                  <span className="new-price">Rs7,000</span>
                </div>
                <div className="tour-details">
                  <p><strong>2 Days</strong></p>
                  <p>Availability : April - October</p>
                  <p>Lahore - Islamabad</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="destinations" id="destinations">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Pakistan's Top Tourism Destinations</h2>
            <a href="#all-destinations" className="view-all-link">/View All Destinations</a>
          </div>
          <p className="section-description">
            Pakistan awe-inspiring destinations should be visited with the hike of charm and excitement. Pakistan is 
            enriched with the vast mountain ranges for trekking lovers, advantour lovers and the relaxing views for the 
            calm personalities, however North Pakistan is particularly called the enduring region worldwide. Breathtaking 
            peaks, scenic lakes, springs, meadows, archaeological sites and there is many more to make rejoice your travel 
            expedition. Visit Pakistan Travel Places complete Tour Packages details and confirm your booking now
          </p>
          <div className="destinations-grid">
            <div className="destination-card">
              <div className="destination-image">
                <img src="/uploads/2025/12/destinations.jpg" alt="Skardu" />
              </div>
              <h3>Skardu</h3>
              <p>4 tours</p>
              <a href="#skardu-tours" className="view-tours-link">View all tours</a>
            </div>
            <div className="destination-card">
              <div className="destination-image">
                <img src="/uploads/2018/11/Siri-Paye-Meadows-700x450.jpg" alt="Shogran Valley" />
              </div>
              <h3>Shogran Valley</h3>
              <p>5 tours</p>
              <a href="#shogran-tours" className="view-tours-link">View all tours</a>
            </div>
            <div className="destination-card">
              <div className="destination-image">
                <img src="/uploads/2019/11/Taobut-PTP-700x450.jpg" alt="Neelum Valley" />
              </div>
              <h3>Neelum Valley</h3>
              <p>5 tours</p>
              <a href="#neelum-tours" className="view-tours-link">View all tours</a>
            </div>
            <div className="destination-card">
              <div className="destination-image">
                <img src="/uploads/2025/12/Hunza-PTP-700x450.jpg" alt="Hunza" />
              </div>
              <h3>Hunza</h3>
              <p>7 tours</p>
              <a href="#hunza-tours" className="view-tours-link">View all tours</a>
            </div>
            <div className="destination-card">
              <div className="destination-image">
                <img src="/uploads/2025/12/destinations.jpg" alt="Fairy Meadows" />
              </div>
              <h3>Fairy Meadows</h3>
              <p>0 tour</p>
              <a href="#fairy-tours" className="view-tours-link">View all tours</a>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Section */}
      <section className="explore-section" style={{backgroundImage: 'url(/uploads/2025/12/exloper-pakistan.jpg)'}}>
        <div className="explore-overlay"></div>
        <div className="container">
          <h2 className="section-title">Explore Pakistan with us.</h2>
          <p className="discount-badge">Discounted Tours 10-30 % off</p>
          <p className="section-description">
            Let's indulge into amazing life time experience of traveling to Pakistan. Hassle-free fully managed tour with 
            option to customization as per client needs, guided tours, safe travelling, best accommodations and quality food. 
            Search your favorite destination below or check out our latest travel blogs.
          </p>
          <button className="btn-primary">See Promotional Tours</button>
        </div>
      </section>

      {/* Why Book Section */}
      <section className="why-book">
        <div className="container">
          <h2 className="section-title">Why Book With Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <img src="/uploads/2025/12/carring-staff-1.png" alt="Caring Staff" />
              </div>
              <h3>CARING STAFF</h3>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <img src="/uploads/2025/12/payment-1.png" alt="Secure Payment" />
              </div>
              <h3>SECURE PAYMENT</h3>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <img src="/uploads/2025/12/custom-tour-1.png" alt="Tour Customization" />
              </div>
              <h3>TOUR CUSTOMIZATION</h3>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <img src="/uploads/2025/12/Price-beat-1.png" alt="Discounted Price" />
              </div>
              <h3>DISCOUNTED PRICE</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Recent Tours Gallery</h2>
            <a href="#all-photos" className="view-all-link">/View All Photos</a>
          </div>
          <p className="section-description">
            Pakistan awe-inspiring destinations should be visited with the hike of charm and excitement. Pakistan is 
            enriched with the vast mountain ranges for trekking lovers, advantour lovers and the relaxing views for the 
            calm personalities, however North Pakistan is particularly called the enduring region worldwide.
          </p>
          <div className="gallery-grid">
            <div className="gallery-item">
              <img src="/uploads/2025/12/1.jpg" alt="Gallery Image 1" className="gallery-image" />
            </div>
            <div className="gallery-item">
              <img src="/uploads/2025/12/2.jpg" alt="Gallery Image 2" className="gallery-image" />
            </div>
            <div className="gallery-item">
              <img src="/uploads/2025/12/3.jpg" alt="Gallery Image 3" className="gallery-image" />
            </div>
            <div className="gallery-item">
              <img src="/uploads/2025/12/4.jpg" alt="Gallery Image 4" className="gallery-image" />
            </div>
            <div className="gallery-item">
              <img src="/uploads/2025/12/5.jpg" alt="Gallery Image 5" className="gallery-image" />
            </div>
            <div className="gallery-item">
              <img src="/uploads/2019/04/123064367_3031583280274672_2231269088405626097_n-700x450.jpg" alt="Gallery Image 6" className="gallery-image" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" id="contact">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>About</h3>
              <p>
                Pakistan, where your journey begins. Discover your next great place, find trips and know about the famous 
                travel destinations of Pakistan. A travel and tourism company of Pakistan, city sightseeing, group and 
                corporate tours, camping and hiking adventures, family and solo trips, and much more for a perfect travel 
                experience in Pakistan!
        </p>
      </div>
            <div className="footer-section">
              <h3>Contact Info</h3>
              <p>Pakistan Address : 8-B, Iqbal Avenue Phase 1, Nazaria-e-Pakistan Rd, Lahore.</p>
              <p>Phone : +92 321 410 6223</p>
              <p>Tel : +92 423 5183 937</p>
              <p>info@pakistantravelplaces.com</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>2018-2026 Pakistan Travel Places. All rights reserved. All other trademarks and photos are the property of their respective owners. Designed and developed by Suave Solutions</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
