import { useContext } from "react";
import { useParams } from "react-router-dom";
function ContactDetailPage() {
    const { id } = useParams();
    const { conttactList } = useContext(AppContext);

    const contact = contactList.find((contact) => contact.id === Number(id));

    if (!contact) {
        return <p>contcat not found</p>;
    }

    return (
        <div className="bg-gray-100 min-h-screen">
            <main className="p-6 max-w-xl mx-auto bg-white rounded-2xl shadow mt-6">
                <h1 className="text-2xl font-bold mb-2">{contact.name}</h1>
                <p className="text-gray-600 mb-1">{contact.email}</p>
                <p className="text-gray-600 mb-1">{contact.phone}</p>
                <p className="text-gray-400 text-sm">ID: {contact.id}</p>
            </main>
        </div>
    );
}

export default ContactDetailPage;
