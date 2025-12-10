import React from 'react';
import HeaderOne from '../Components/Header/HeaderOne';
import AboutSection from '../Components/About/About';
import Footer from '../Components/Footer/FooterOne';
import { Helmet } from "react-helmet-async";   // ✅ correct import

function AboutPage() {
    return (
        <>
            <Helmet>
                <title>About Tickling Tummy – Meet the Family Bringing Homemade Food to Coimbatore</title>
                <meta 
                    name="description" 
                    content="Discover how Tickling Tummy began in a small Coimbatore kitchen. Meet Pramila, Ankita, and Pawan—the family behind the homemade vegetarian meals cooked with care and love."
                />
                <meta 
                    name="keywords" 
                    content="About Tickling Tummy, Homemade vegetarian food Coimbatore, Tickling Tummy story, Pramila Ankita Pawan, Family-run food business Coimbatore, Healthy home-cooked meals Coimbatore, Pure veg food services, Homemade catering Coimbatore, Tickling Tummy founders"
                />
            </Helmet>

            <HeaderOne />
            <AboutSection />
            <Footer />
        </>
    );
}

export default AboutPage;
