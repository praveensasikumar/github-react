import React from 'react';
import HeaderOne from '../Components/Header/HeaderOne';
import ContactSection from '../Components/Contact/ContactOne'; // renamed import
import Footer from '../Components/Footer/FooterOne';
import { Helmet } from "react-helmet-async";   // ✅ correct import

function AboutPage() { // renamed component
    return (
        <>
        <Helmet>
    <title>
        Contact Tickling Tummy – Homemade Food Orders, Subscriptions & Catering | Coimbatore
    </title>

    <meta
        name="description"
        content="Get in touch with Tickling Tummy in Coimbatore. Call, WhatsApp, or fill our form to order homemade vegetarian food, book catering, or request a dine-in invite."
    />

    <meta
        name="keywords"
        content="Contact Tickling Tummy, Homemade food Coimbatore, Vegetarian food orders, Veg catering Coimbatore, Daily meal subscriptions, Sunday dine-in Coimbatore, Order veg meals, Book catering Coimbatore, Tickling Tummy phone, Tickling Tummy WhatsApp"
    />
</Helmet>

            <HeaderOne />
            <ContactSection />
            <Footer />
        </>
    );
}

export default AboutPage;
