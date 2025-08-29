import styles from './search.module.css';
import {useDispatch, useSelector} from "react-redux";
import {changeFilter, selectNameFilter} from "../../redux/filtersSlice.js";

const SearchBox = () => {
    const dispatch = useDispatch();
    const filter = useSelector(selectNameFilter);
    
    return (
        <input
            type="text"
            value={filter}
            onChange={(event) => dispatch(changeFilter(event.target.value))}
            className={styles.searchInput}
            placeholder="Find contacts by name"
        />
    );
};

export default SearchBox;