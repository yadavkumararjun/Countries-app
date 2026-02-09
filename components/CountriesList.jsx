import React, { useEffect, useState } from "react";
// import countriesData from '../countriesData'
import CountryCard from "./CountryCard";
import CountryListShimmer from "./CountryListShimmer";

export default function CountriesList({ query }) {
  const [countriesData, setCountriesData] = useState([]);

  // const [filteredData, setQuery] = useFilter(data, () => '')

  useEffect(() => {
    fetch(
      "https://restcountries.com/v3.1/all?fields=name,capital,population,flags,region,",
    )
      .then((res) => res.json())
      .then((data) => {
        setCountriesData(data);
      });
  }, []);

  if (!countriesData.length) {
    return <CountryListShimmer />;
  }

  return (
    <>
      <div className="countries-container">
        {countriesData
          .filter((country) => {
            const name = country.name?.common?.toLowerCase() || "";
            const region = country.region?.toLowerCase() || "";
            const search = query?.toLowerCase() || "";

            return name.includes(search) || region.includes(search);
          })
          .map((country) => {
            return (
              <CountryCard
                key={country.name.common}
                name={country.name.common}
                flag={country.flags.svg}
                population={country.population}
                region={country.region}
                capital={country.capital?.[0]}
              />
            );
          })}
      </div>
    </>
  );
}
// import React , {useEffect, useState ,useEffect} from 'react'
// // import countriesData from '../countriesData'
// import CountryCard from './CountryCard'
// import{
//   createBrowserRouter ,
//   RouterProvider ,

// } from "react-router-dom" ;
// import CountryListShimmer from './CountryListShimmer';

// export default function CountriesList({query}) {
//   const [countriesData , setcountriesData] = useState([])
//   useEffect(()=>{
//     fetch('https://restcountries.com/v3.1/all?fields=name,capital,population,flags,region')
//   .then((res) => res.json())
//   .then((data)=>{
//     setcountriesData(data) ;
//   }) ;
//   } , [])

//   if(!countriesData.length){
//     return  <CountryListShimmer/>
//   }

//   return (
//     <>
//     <div className="countries-container">
//       {countriesData.filter((country) => country.name.common.toLowerCase().includes(query)).map((country) => {
//         return (
//           <CountryCard
//             key={country.name.common}
//             name={country.name.common}
//             flag={country.flags.svg}
//             population={country.population}
//             region={country.region}
//             capital={country.capital?.[0]}
//           />
//         )
//       })}
//     </div>
//     </>
//   )
// }
