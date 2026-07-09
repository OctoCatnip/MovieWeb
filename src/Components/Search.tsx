import React from "react";

interface SearchProps {
  searchTerm: any;
  setSearchTerm: any;
}

const Search = ({ searchTerm, setSearchTerm }: SearchProps) => {
  return (
    <div className="search">
      <div>
        <img src="./src/assets/svg/search.svg" alt="search" />
        <input
          type="text"
          placeholder="Search for movies, TV shows, actors, more..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>
    </div>
  );
};

export default Search;
