import styles from './contact.module.css'
import {useDispatch} from "react-redux";
import {deleteContact} from "../../redux/contactsOps.js";

const Contact = ({ id, name, phone }) => {
    const dispatch = useDispatch();
    
    return (
        <li className={styles.contactItem} key={id}>
            <div className={styles.contactContainer}>
                <div className={styles.contactDetails}>
                    <span className={styles.contactIcon}>👤</span>
                    <span className={styles.contactName}>{name}</span>
                </div>
                <div className={styles.contactPhone}>
                    <span className={styles.phoneIcon}>📞</span>
                    <span className={styles.phoneNumber}>{phone}</span>
                </div>
            </div>
            <button onClick={() => dispatch(deleteContact(id))} className={styles.deleteButton}>Delete</button>
        </li>
    );
};

export default Contact;