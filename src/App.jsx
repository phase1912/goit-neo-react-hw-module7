import './App.css'
import ContactList from "./components/contactList/ContactList.jsx";
import SearchBox from "./components/searchBox/SearchBox.jsx";
import ContactForm from "./components/contactForm/ContactForm.jsx";
import {useEffect} from "react";
import {fetchContacts} from "./redux/contactsOps.js";
import {useDispatch} from "react-redux";

function App() {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchContacts());
    }, [dispatch]);
    
    return (
        <div className="container">
            <h1>Phonebook</h1>
            <ContactForm />
            <SearchBox />
            <ContactList />
        </div>
    )
}

export default App;
