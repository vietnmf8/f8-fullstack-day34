/* Cài thư viện từ ngoài */
import { BrowserRouter as Router, Routes, Route } from "react-router";
import Header from "./components/Header";
import Footer from "./components/Footer";

/* Truyền file nội bộ của dự án */
import Home from "./pages/Home";
import News from "./pages/News";
import About from "./pages/About";

function App() {
    return (
        <Router>
            <>
                <Header />
                <main>
                    <Routes>
                        {/* path="/" = trang chủ = index */}
                        <Route index element={<Home />} />
                        <Route path="news" element={<News />} />
                        <Route path="about" element={<About />} />
                    </Routes>
                </main>

                <Footer />
            </>
        </Router>
    );
}

export default App;
