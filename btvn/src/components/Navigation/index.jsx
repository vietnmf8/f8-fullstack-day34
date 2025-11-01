import { NavLink } from "react-router";

const items = [
    {
        path: "/",
        title: "Home",
    },
    {
        path: "/news",
        title: "News",
    },
    {
        path: "/about",
        title: "About",
    },
];

function Navigation() {
    /* Hàm Render Item */

    return (
        <nav>
            <ul>
                {items.map((item, index) => (
                    <li key={index}>
                        <NavLink to={item.path}>{item.title}</NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default Navigation;
