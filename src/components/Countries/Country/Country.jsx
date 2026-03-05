import React, { useState } from 'react';
import './Country.css';

const Country = ({ country, handleVisitedCountries, handleCountryLists }) => {
    const { name, flags, population, continents, area } = country;
    const [visited, setVisited] = useState(false);
    const [countryName, setCountryName] = useState(false);

    const handleVisited = () => {
        setVisited(!visited);
        handleVisitedCountries(country);
    }

    const handleVisitedCountryName = () => {
        setCountryName(!countryName);
        handleCountryLists(country);
    }

    return (
        <div className={`country ${visited && "country-visited"}`}>
            <img src={flags.flags.png} alt={flags.flags.alt} />
            <h1> {name.common}</h1>
            <p>Population: {population.population}</p>
            <h2>Continents: {continents.continents[0]}</h2>
            <h4>Area: {area.area} {area.area > 390757 ? 'Big Country' : "Small Country"}</h4>
            <div style={{display: "flex", justifyContent:"space-between"}}>
                <button onClick={handleVisited}>{visited ? "Visited" : "Not Visited"}
                </button>
                <button onClick={handleVisitedCountryName}>{countryName?"CountryNameAdded" : "NotAddedCountryName"}</button>
            </div>
        </div>
    );
};

export default Country;