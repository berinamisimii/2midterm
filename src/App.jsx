import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ContactDetailPage from "./pages/ContactDetailPage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {

    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/contacts/:id" element={<ContactDetailPage />} />
            <Route path="/auth/login" element={<LoginPage />} />
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    );
}

export default App;