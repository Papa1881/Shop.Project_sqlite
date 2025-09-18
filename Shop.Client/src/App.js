import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Outlet, Link } from "react-router-dom";
export default function App() {
    return (_jsxs("div", { style: { maxWidth: 960, margin: "0 auto", padding: 24 }, children: [_jsxs("nav", { style: { display: "flex", gap: 12, marginBottom: 24 }, children: [_jsx(Link, { to: "/", children: "Home" }), _jsx(Link, { to: "/products-list", children: "Products" }), _jsx("a", { href: "/admin", target: "_blank", rel: "noreferrer", children: "Admin" })] }), _jsx(Outlet, {})] }));
}
