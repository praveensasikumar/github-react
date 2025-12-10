import React from 'react';
import HeaderOne from '../Components/Header/HeaderOne';
import FoodDeliveryInTrain from '../Components/FoodDeliveryInTrain/FoodDeliveryInTrain'; // renamed import
import Footer from '../Components/Footer/FooterOne';
import { Helmet } from "react-helmet-async";   // ✅ correct import

function FoodDeliveryInTrainPage() { // renamed component
    return (
        <>

        <Helmet>
    <title>
        Order Veg Food on Train at Coimbatore Junction (CBE) – Pre-Book & Delivery | Tickling Tummy
    </title>

    <meta
        name="description"
        content="Traveling through Coimbatore Junction (CBE)? Pre-order your homemade vegetarian meal with Tickling Tummy. Delivered hot to your train seat."
    />

    <meta
        name="keywords"
        content="Train food delivery Coimbatore, Order veg food on train, Coimbatore Junction CBE meals, Train catering Coimbatore, Veg food IRCTC alternative, Homemade train meals Coimbatore, Tickling Tummy delivery, Train seat food service, Pre-book train food Coimbatore"
    />
</Helmet>

            <HeaderOne />
            <FoodDeliveryInTrain />
            <Footer />
        </>
    );
}

export default FoodDeliveryInTrainPage;
