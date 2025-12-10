import React from 'react';
import HeaderOne from '../Components/Header/HeaderOne';
import Gifting from '../Components/Gifting/Gifting'; // renamed import
import Footer from '../Components/Footer/FooterOne';
import { Helmet } from "react-helmet-async";   // ✅ correct import

function GiftingPage() { // renamed component
    return (
        <>

        <Helmet>
    <title>
        Homemade Festive Gift Hampers in Coimbatore – Sweets & Savories | Tickling Tummy
    </title>

    <meta
        name="description"
        content="Looking for authentic homemade sweet & savory gift hampers in Coimbatore? Tickling Tummy crafts festive boxes for Diwali, Holi, New Year & more—made fresh, packed beautifully, and delivered locally!"
    />

    <meta
        name="keywords"
        content="Festive gift hampers Coimbatore, Homemade sweets Coimbatore, Savory snacks gift box, Diwali sweets Coimbatore, Holi snack hampers, New Year gift hampers, Vegetarian festive gifts, Tickling Tummy hampers, Fresh homemade snacks Coimbatore, Sweet and savory gift packs"
    />
</Helmet>

            <HeaderOne />
            <Gifting />
            <Footer />
        </>
    );
}

export default GiftingPage;
