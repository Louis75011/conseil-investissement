import React from 'react';

export default function BannerSection() {
    return (
        <section aria-label="Bannière" className="w-full">
            <img
                src="/banniere.jpg"
                alt="Nicolas V. — Conseil Patrimonial Indépendant"
                className="w-full h-64 md:h-96 object-cover object-center"
            />
        </section>
    );
}
