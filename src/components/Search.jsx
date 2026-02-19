import React from "react";

function Search({ onSearchChange }) {
  return (
    <div className="searchbar">
      <label htmlFor="search">Search Plants:</label>
      <input
        id="search"
        placeholder="Type a name to search..."
        type="text"
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  );
}


export default Search;
