import React from 'react'
import HeaderOne from '../Components/Header/HeaderOne'
import Home from '../Components/Home/Home'
import Footer from '../Components/Footer/FooterOne'
import { Helmet } from "react-helmet-async";   // ✅ correct import


function HomeOne() {
    return (
        <div>
            <Helmet>
    <title>
        Homemade Pure Veg Food in Coimbatore – Daily Meals, Catering & Dine-In | Tickling Tummy
    </title>

    <meta
        name="description"
        content="Tickling Tummy serves homemade vegetarian food across Coimbatore. From daily meals, subscriptions, and event catering to Sunday dine-ins—fresh, pure, and made with love."
    />

    <meta
        name="keywords"
        content="Homemade vegetarian food Coimbatore, Pure veg meals Coimbatore, Daily meal subscription Coimbatore, Veg catering Coimbatore, Sunday dine-in Coimbatore, Tickling Tummy, Homemade lunch dinner Coimbatore, Vegetarian catering services, Healthy homemade food Coimbatore"
    />
</Helmet>

            <HeaderOne />
            <Home />
            <Footer />

        </div>
    )
}

export default HomeOne
