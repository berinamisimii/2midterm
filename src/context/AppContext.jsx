import { createContext, useState } from "react";
export const AppContext = createContext(null);

const initialContacts = [
    { id: 1, name: "Leanne Graham", email: "leane@aprilz.bix", phone: "1-770-736-8031"},
    { id: 2, name: "Ervin howell", email: "shanna@melisa.tv", phone: "010-692-6593"},
    { id: 3, name: "clementine bauch", email: "nathan@yesenia.net", phone: "1-463-123-4447"},
]

function AppProvider({ children }) {
    const [currentUser, setCurrentUser] = useState({
        username: "",
        loggedIn: false,
    });
    const [contactList, setContactList] = useState(initialContacts);
    function login(username) {
        setCurrentUser({
            username: username,
            loggedIn: true,
        });
    }
    function logout() {
        setCurrentUser({
            username: "",
            loggedIn: false,
        });
    }
    function addContact(newContact) {
        setContactList([...contactList, newContact]);
    }
    return (

        <AppContext.Provider
            value={{ currentUser, login, logout, contactList, addContact }}>
            {children}
        </AppContext.Provider>
    );
}

export default AppProvider;
