import paths from "@/configs/path";
import { NavLink } from "react-router";

const items = [
    {
        path: paths.home,
        title: "Home",
    },
    {
        path: paths.news,
        title: "News",
    },
    {
        path: paths.contact,
        title: "Contact",
    },
    {
        path: paths.login,
        title: "Login",
    },
    {
        path: paths.register,
        title: "Register",
    },
];

function Navigation() {
    /* Hàm Render Item */

    return (
        <nav>
            <ul>
                {items.map((item, index) => (
                    <li key={index}>
                        <NavLink
                            className={({ isActive }) =>
                                isActive ? "current" : ""
                            }
                            to={item.path}
                        >
                            {item.title}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default Navigation;
