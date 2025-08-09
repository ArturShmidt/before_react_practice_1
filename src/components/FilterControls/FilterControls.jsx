import { FaArrowUp, FaArrowDown} from 'react-icons/fa';

export const FilterControls = ({ query, setQuery, findCategory, setFindCategory, sortQuery, setSortQuery }) => (
  <div className="FilterControls">
    <input type="text" placeholder="Search by title..." value={query} onChange={(e) => setQuery(e.target.value)} />
    <select value={findCategory} onChange={(e) => setFindCategory(e.target.value)}>
      <option>All categories</option>
      <option>Work</option>
      <option>Personal</option>
      <option>Study</option>
    </select>
    <div className="buttons">
      <p className="sortBy">Sort by:</p>
      <button className={`${sortQuery === 'Priority' ? 'buttons_selected' : ''}`}
        onClick={() => setSortQuery('Priority')}>Priority<FaArrowUp /></button>
      <button className={`${sortQuery === 'Title' ? 'buttons_selected' : ''}`}
      onClick={() => setSortQuery('Title')}>Title<FaArrowDown /></button>
      <button className={`${sortQuery === 'Due Date' ? 'buttons_selected' : ''}`}
      onClick={() => setSortQuery('Due Date')}>Due Date</button>
      {(sortQuery !== '' || query !== '' || findCategory !== 'All categories') && 
      (<button onClick={() => {setSortQuery(''); setQuery(''); setFindCategory('All categories')}}>Clear</button>)}
    </div>
  </div>
);