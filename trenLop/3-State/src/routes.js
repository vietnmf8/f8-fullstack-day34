import paths from "./configs/path";
import AuthLayout from "./layouts/AuthLayout";
import DefaultLayout from "./layouts/DefaultLayout";
import NoLayout from "./layouts/NoLayout";

import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Login from "./pages/Login";
import News from "./pages/News";
import NotFound from "./pages/NotFound";
import Policy from "./pages/Policy";
import Products from "./pages/Products";
import Register from "./pages/Register";
import Term from "./pages/Term";
import Todo from "./pages/Todo";

const routes = [
    {
        layout: DefaultLayout,
        children: [
            { path: paths.home, component: Home },
            { path: paths.news, component: News },
            { path: paths.products, component: Products },
        ],
    },
    {
        layout: AuthLayout,
        children: [
            { path: paths.login, component: Login },
            { path: paths.register, component: Register },
        ],
    },
    {
        layout: NoLayout,
        children: [
            { path: paths.contact, component: Contact },
            { path: paths.notFound, component: NotFound },
            { path: paths.policy, component: Policy },
            { path: paths.term, component: Term },
            { path: paths.todo, component: Todo },
            
        ],
    },
];

export default routes;
