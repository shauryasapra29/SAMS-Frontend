export default function SearchBar({ onSearch }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const value = e.target.asset.value.trim();
    if (!value) return;
    onSearch(value);
    e.target.reset();
  };

  return (
    <div className="floating-container">
      <form className="search-bar" onSubmit={handleSubmit}>
        <div className="input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            name="asset"
            placeholder="Search by Serial Number..."
            autoFocus
          />
        </div>
        <button type="submit">LOCATE</button>
      </form>
    </div>
  );
}
