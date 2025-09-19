import styles from "./product.module.css";
export default function Product() {
    return (
        <>
            <nav className={styles.nav}>
                <ul>
                    <li className="product-logo">
                        <img src="/images/product/scooter-logo.png" alt="CooCoo Logo" width={50} height={50} />
                    </li>
                    <li>
                        <a href="#">Products</a>
                        <a href="#">About</a>
                        <a href="#">Contact</a>
                    </li>
                    <li>
                        <button className={`${styles.button} ${styles.secondary}`}>Log In</button>
                        <button className={`${styles.button} ${styles.primary}`}>Sign up</button>
                    </li>
                </ul>
            </nav>

            <header className={styles.header}>
                <div className={styles.headerContainer}>
                    <div className={`${styles.header} ${styles.heroSectionText}`}>
                        <h1>Coocoo's</h1>
                        <h1>Scooter</h1>
                        <p>Simple and sleek design with users in mind. Our scooters are built for durability and comfort.</p>

                        <a href="#">
                            <button className={`${styles.header} ${styles.buyNowContainer}`}>
                                <div>
                                    <svg width="22" height="14" viewBox="0 0 25 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M24.5 5L18.4655 -7.19605e-08L18.4655 4L0.5 4L0.5 6L18.4655 6L18.4655 10L24.5 5Z" fill="#F7EAE3" />
                                    </svg>
                                </div>

                                <p className={styles.learnMore}>Learn More</p>
                            </button>
                        </a>
                    </div>

                    <div className={`${styles.header} ${styles.heroSectionImage}`}>
                        <img src="/images/product/scooter-hero.png" alt="Scooter Hero Logo" width={700} />
                    </div>
                </div>
            </header>

            <main className={styles.main}>
                <div className={styles.mainContainer}>
                    <h2>Product Features</h2>
                    <p>
                        From long-lasting battery life to top-notch safety features, our scooters are designed to provide you with the best riding experience possible.
                    </p>

                    <div className={styles.featuresGrid}>
                        <div className={styles.featureCard}>
                            <div className={styles.featuredCardImage}>
                                <img src="/images/product/scooter-full.png" alt="Long Lasting battery" width={700} />
                            </div>

                            <div className={`${styles.featureCard} ${styles.featureCardText}`}>
                                <h3>Long-lasting Battery</h3>
                                <p>Go the distance with our high-capacity battery that ensures you can ride longer without frequent recharges.</p>
                            </div>
                        </div>

                        <div className={styles.featureCard}>
                            <div className={styles.featuredCardImage}>
                                <img src="/images/product/scooter-quality.png" alt="Durable Build" width={700} />
                            </div>

                            <div className={`${styles.featureCard} ${styles.featureCardText}`}>
                                <h3>Durable Build</h3>
                                <p>Our scooters are built with premium materials to withstand daily wear and tear, ensuring longevity and reliability.</p>
                            </div>
                        </div>

                        <div className={styles.featureCard}>
                            <div className={styles.featuredCardImage}>
                                <img src="/images/product/scooter-part.png" alt="Safety First" width={700} />
                            </div>

                            <div className={`${styles.featureCard} ${styles.featureCardText}`}>
                                <h3>Safety First</h3>
                                <p>Equipped with advanced safety features, including anti-lock brakes and bright LED lights for enhanced visibility.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>


            <footer className={styles.footer}>
                <div className={styles.footerContainer}>
                    <div className={styles.footerSection}>
                        <h4>Company</h4>
                        <a href="#">About Us</a>
                        <a href="#">Careers</a>
                        <a href="#">Press</a>
                    </div>

                    <div className={styles.footerSection}>
                        <h4>Support</h4>
                        <a href="#">Help Center</a>
                        <a href="#">Safety Center</a>
                        <a href="#">Community Guidelines</a>
                    </div>

                    <div className={styles.footerSection}>
                        <h4>Contact</h4>
                        <a href="mailto:support@example.com">support@example.com</a>
                        <a href="tel:+1234567890">+1 (234) 567-890</a>
                        <a href="#">13th Street, New York, USA</a>
                    </div>

                    <div className={styles.footerSection}>
                        <h4>Install App</h4>
                        <div className={styles.appLogos}>
                            <a href="#"><img src="/images/product/app-store.png" alt="App Store" width={120} /></a>
                            <a href="#"><img src="/images/product/google-play.png" alt="Play Store" width={120} /></a>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}