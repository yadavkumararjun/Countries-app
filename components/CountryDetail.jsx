import React, { useEffect, useState } from "react";

import "./CountryDetail.css";
import { Link, useLocation, useParams } from "react-router-dom";
import { useTheme } from "../hooks/useTheme";
import CountryShimmer from "./CountryShimmer";

export default function CountryDetail() {
  const [isDark] = useTheme();
  const params = useParams();
  const { state } = useLocation();
  const countryName = params.country;

  const [countryData, setCountryData] = useState(null);
  const [notFound, setNotFound] = useState(false);

  function updateCountryData(data) {
    setCountryData({
      name: data.name.common || data.name,
      nativeName: Object.values(data.name.nativeName || {})[0]?.common,
      population: data.population,
      region: data.region,
      subregion: data.subregion,
      capital: data.capital,
      flag: data.flags.svg,
      tld: data.tld,
      languages: Object.values(data.languages || {}).join(", "),
      currencies: Object.values(data.currencies || {})
        .map((currency) => currency.name)
        .join(", "),
      borders: [],
      maps: data.maps,
    });

    if (!data.borders) {
      data.borders = [];
    }

    Promise.all(
      data.borders.map((border) => {
        return fetch(`https://restcountries.com/v3.1/alpha/${border}
`)
          .then((res) => res.json())
          .then(([borderCountry]) => borderCountry.name.common);
      }),
    ).then((borders) => {
      setTimeout(() =>
        setCountryData((prevState) => ({ ...prevState, borders })),
      );
    });
  }

  useEffect(() => {
    if (state) {
      updateCountryData(state);
      return;
    }

    fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
      .then((res) => res.json())
      .then(([data]) => {
        updateCountryData(data);
      })
      .catch((err) => {
        console.log(err);
        setNotFound(true);
      });
  }, [countryName]);

  if (notFound) {
    return <div>Country Not Found</div>;
  }

  return (
    <main className={`${isDark ? "dark" : ""}`}>
      <div className="country-details-container">
        <span className="back-button" onClick={() => history.back()}>
          <i className="fa-solid fa-arrow-left"></i>&nbsp; Back
        </span>
        {countryData === null ? (
          <CountryShimmer />
        ) : (
          <div className="country-details">
            <img src={countryData.flag} alt={`${countryData.name} flag`} />
            <div className="details-text-container">
              <h1>{countryData.name}</h1>
              <div className="details-text">
                <p>
                  <span className="label">Native Name:</span>
                  <span className="value">
                    {countryData.nativeName || countryData.name}
                  </span>
                </p>

                <p>
                  <span className="label">Population:</span>
                  <span className="value">
                    {countryData.population.toLocaleString("en-IN")}
                  </span>
                </p>

                <p>
                  <span className="label">Region:</span>
                  <span className="value">{countryData.region}</span>
                </p>

                <p>
                  <span className="label">Sub Region:</span>
                  <span className="value">{countryData.subregion}</span>
                </p>

                <p>
                  <span className="label">Capital:</span>
                  <span className="value">
                    {countryData.capital?.join(", ") || "N/A"}
                  </span>
                </p>

                <p>
                  <span className="label">Top Level Domain:</span>
                  <span className="value">{countryData.tld?.join(", ")}</span>
                </p>

                <p>
                  <span className="label">Currencies:</span>
                  <span className="value">{countryData.currencies}</span>
                </p>

                <p>
                  <span className="label">Languages:</span>
                  <span className="value">{countryData.languages}</span>
                </p>
              </div>

              {countryData.borders.length !== 0 && (
                <div className="border-countries">
                  <b>Border Countries: </b>&nbsp;
                  {countryData.borders.map((border) => (
                    <Link key={border} to={`/${border}`}>
                      {border}
                    </Link>
                  ))}
                </div>
              )}

              {countryData?.maps?.googleMaps && (
                <a
                  href={countryData.maps.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="map-fab"
                  title="View on Map"
                >
                  <i className="fa-solid fa-map-location-dot"></i>
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
