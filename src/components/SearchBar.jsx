const SearchBar = ({ searchTerm, setSearchTeam }) => {
    return (
        <div>
            <input 
            type="text"
            placeholder="search products...."
            value={serchTerm}
            onChange={(e) => setSearchTeam(e.target.value)}
            />
        </div>
    );
};
export default SearchBar;