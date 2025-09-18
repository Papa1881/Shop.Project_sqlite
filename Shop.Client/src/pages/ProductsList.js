import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { api } from "../api";
import { Link } from "react-router-dom";
export default function ProductsList() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        let ignore = false;
        (async () => {
            try {
                const { data } = await api.get("/products");
                if (!ignore)
                    setItems(data);
            }
            finally {
                if (!ignore)
                    setLoading(false);
            }
        })();
        return () => { ignore = true; };
    }, []);
    return (_jsxs("div", { children: [_jsxs("h2", { children: ["\u0421\u043F\u0438\u0441\u043E\u043A \u0442\u043E\u0432\u0430\u0440\u043E\u0432 (", items.length, ")"] }), loading ? "Загрузка..." : (_jsx("ul", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 16 }, children: items.map(p => (_jsxs("li", { style: { border: "1px solid #eee", padding: 12, borderRadius: 8 }, children: [_jsx(Link, { to: `/${p.id}`, children: _jsx("h3", { style: { margin: "8px 0" }, children: p.title }) }), _jsx(Link, { to: `/${p.id}`, children: _jsx("div", { style: { aspectRatio: "4/3", background: "#f6f6f6", display: "grid", placeItems: "center" }, children: _jsx("span", { children: "image" }) }) }), _jsxs("div", { style: { marginTop: 8 }, children: ["\u0426\u0435\u043D\u0430: ", p.price] })] }, p.id))) }))] }));
}
