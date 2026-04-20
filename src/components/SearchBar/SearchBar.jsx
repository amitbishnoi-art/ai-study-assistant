import { MdSearch, MdClose } from 'react-icons/md';
import './SearchBar.css';

function SearchBar({ value, onChange, placeholder = 'Search...' }) {
  return (
    <div className="search-bar">
      <MdSearch className="search-icon" />
      <input
        type="text"
        className="input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        id="search-input"
      />
      {value && (
        <button className="clear-btn" onClick={() => onChange('')} aria-label="Clear search">
          <MdClose />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
