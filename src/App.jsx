import React, { useState, useEffect } from "react";

function App() {
  // ----- State -----
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("all");

  // ----- Fetch countries -----
  useEffect(() => {
    const fetchCountries = async () => {
      setLoading(true);
      setError(null);

      // Determine URL based on search + region
      let url = "";
      if (search.length >= 2) {
        url = `https://restcountries.com/v3.1/name/${search}?fields=name,flags,region,population,cca3`;
      } else if (region !== "all") {
        url = `https://restcountries.com/v3.1/region/${region}?fields=name,flags,region,population,cca3`;
      } else {
        url = "https://restcountries.com/v3.1/all?fields=name,flags,region,population,cca3";
      }

      try {
        const res = await fetch(url);

        // Handle "not found" gracefully
        if (!res.ok) {
          if (res.status === 404) {
            setCountries([]); // no results
            return;
          }
          throw new Error("Failed to fetch countries");
        }

        const data = await res.json();
        setCountries(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, [search, region]);

  // ----- UI -----
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🌍 Countries Explorer</h1>

      {/* Search + Region Filter */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search countries..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          style={{ padding: "5px" }}
        >
          <option value="all">All</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>

      {/* Loading / Error */}
      {loading && <p>Loading countries...</p>}
      {error && (
        <div>
          <p>Error: {error}</p>
          <button onClick={() => setRegion(region)}>Retry</button>
        </div>
      )}

      {/* Countries List */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {!loading && countries.length === 0 && <p>No countries found.</p>}

        {countries.map((country) => (
          <li
            key={country.cca3}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "5px",
            }}
          >
            <img
              src={country.flags?.png}
              alt={country.name?.common}
              width="50"
              style={{ marginRight: "10px", verticalAlign: "middle" }}
            />
            <strong>{country.name?.common}</strong>
            <p>Region: {country.region}</p>
            <p>Population: {country.population?.toLocaleString()}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;