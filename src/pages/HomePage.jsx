import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
function HomePage() {
    const { contactList, addContact, currentUser, logout } =
        useContext(AppContext);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");

    function handleAddContact(event) {
        event.preventDefault();

        const newContact = {
            id: contactList.length + 1,
            name: name,
            email: email,
            phone: phone,
        };

        addContact(newContact);
        setName("");
        setEmail("");
        setPhone("");
    }

    return (
        <div>
            <main>
                <div>
                    {currentUser.loggedIn === false ? (
                        <p>no user logged in</p>
                    ) : (
                        <>
                            <p> hi {currentUser.username}</p>
                            <button onClick={logout}>logout</button>
                        </>
                    )}
                </div>

                <div>
                    <h2>add a contact</h2>

                    <form onSubmit={handleAddContact}>
                        <input
                            type="text"
                            placeholder="name"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                        />

                        <input
                            type="email"
                            placeholder="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="phone"
                            value={phone}
                            onChange={(event) => setPhone(event.target.value)}
                        />
                        <button>Add</button>
                    </form>
                </div>

                {contactList.map((contact) => (
                    <div key={contact.id}>
                        <Link
                            to={`/contacts/${contact.id}`}
                        >
                            <h2>{contact.name}</h2>
                            <p>{contact.email}</p>
                            <p>{contact.phone}</p>
                        </Link>
                    </div>
                ))}
            </main>
        </div>
    );
}
export default HomePage;