import './Skills.css';
import { useSelector, useDispatch } from 'react-redux';
import { changeSearch } from '../../store/SearchSlice';

export default function Skills() {
  const { items, loading, error, search } = useSelector(state => state.search);
  const dispatch = useDispatch();

  const handleSearch = ({ target }) => {
    const { value } = target;
    dispatch(changeSearch(value));
  };

  const hasQuery = search.trim() !== '';

  return (
    <div className="skills-container">
      <div className="search-container">
        <input
          type="search"
          value={search}
          onChange={handleSearch}
          placeholder="Search skills..."
          className="search-input"
        />
      </div>
      {!hasQuery && (
        <div className="empty-state">
          Type something to search...
        </div>
      )}
      {hasQuery && loading && (
        <div className="loading-state">Searching...</div>
      )}
      {error ? (
        <div className="error-state">Error occurred: {error}</div>
      ) : (
        <ul className="skills-list">
          {items.map(item => (
            <li key={item.id} className="skill-item">
              {item.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
