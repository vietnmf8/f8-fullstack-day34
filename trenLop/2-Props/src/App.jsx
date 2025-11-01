/* Cài thư viện từ ngoài */
import { BrowserRouter as Router, Routes, Route } from "react-router";
import Header from "./components/Header";

/* Truyền file nội bộ của dự án */
import Home from "./pages/Home";
import News from "./pages/News";
import Contact from "./pages/Contact";
import Register from "./pages/Register";
import Login from "./pages/Login";
import DefaultLayout from "./layouts/DefaultLayout";
import AuthLayout from "./layouts/AuthLayout";
import NotFound from "./pages/NotFound";
import routes from "./routes";

function App() {
    return (
        <Router>
            <Routes>
                {routes.map((route, index) => {
                    const Layout = route.layout;
                    return (
                        <Route key={index} element={<Layout />}>
                            {route.children.map((child, index) => {
                                const Component = child.component;
                                return (
                                    <Route
                                        key={index}
                                        path={child.path}
                                        element={<Component />}
                                    />
                                );
                            })}
                        </Route>
                    );
                })}
            </Routes>
        </Router>
    );
}

export default App;
