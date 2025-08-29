import {ErrorMessage, Field, Form, Formik} from "formik";
import styles from "./form.module.css";
import {nanoid} from "nanoid";
import * as Yup from 'yup';
import {useDispatch} from "react-redux";
import {addContact} from "../../redux/contactsOps.js";

const ContactForm = () => {
    const dispatch = useDispatch();
    
    const validationSchema = Yup.object().shape({
        name: Yup.string().min(3, 'Too short!').max(50, 'Too long!').required('Required'),
        number: Yup.string().required('Required'),
    });

    const handleSubmit = (values, { resetForm }) => {
        const newContact = { id: nanoid(), ...values };
        dispatch(addContact(newContact));
        resetForm();
    };

    return (
        <Formik
            initialValues={{ name: '', number: '' }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
        >
            {() => (
                <Form className={styles.form}>
                    <Field type="text" name="name" placeholder="Name" className={styles.field}/>
                    <ErrorMessage name="name" component="div" className={styles.error}/>
                    <Field type="text" name="number" placeholder="Number" className={styles.field}/>
                    <ErrorMessage name="number" component="div" className={styles.error}/>
                    <button className={styles.submitButton} type="submit">Add Contact</button>
                </Form>
            )}
        </Formik>
    );
}

export default ContactForm;