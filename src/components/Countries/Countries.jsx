import React, { use, useState } from 'react';
import Country from './Country/Country';
import './Countries.css'

const Countries = ({countriesPromise}) => {
    const [visitedCountries, setVisitedCountries] = useState([]);
    const [countryLists, setCountryLists] = useState([]);
    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;

    const handleVisitedCountries = (country) => {
        setVisitedCountries([...visitedCountries, country]);
        
    }

    const handleCountryLists = (country) => {
        setCountryLists([...countryLists, country])
    }

    return (
        <div>
            <h1>Hello from the Countries components: {countries.length}</h1>
            <h1>Total Visited Countries</h1>
            <h1>Visited Country List</h1>
                <ol>
                    {countryLists.map(country => <li key={country.cca3.cca3}>{country.name.common}</li>)}
                </ol>
            <div className='countries'>
                {
                visitedCountries.map(country=> <img key={country.cca3.cca3} className='country' src={country.flags.flags.png} alt={country.flags.flags.png}></img>)
                }
            </div>
            <div className='countries'>
                {countries.map(country => <Country 
                key={country.cca3.cca3}
                country={country}
                handleVisitedCountries={handleVisitedCountries}
                handleCountryLists={handleCountryLists}
                ></Country>)}
            </div>
        </div>
    );
};

export default Countries;