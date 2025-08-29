import Contact from "../contact/Contact.jsx";
import styles from "./contactList.module.css";
import {selectError, selectFilteredContacts, selectLoading} from "../../redux/contactsSlice.js";
import {useSelector} from "react-redux";
import Loader from "../loader/Loader.jsx";

const ContactList = () => {
    const contacts = useSelector(selectFilteredContacts);
    const loading = useSelector(selectLoading);
    const error = useSelector(selectError);
    
    if (loading) return <Loader/>;
    if (error) return <div className="error">{error}</div>;
    
    return (
        <ul className={styles.listContainer}>
            {contacts.map(({ id, name, number }) => <Contact key={id} id={id} name={name} phone={number} />)}
        </ul>
    );
}

export default ContactList;