import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { api } from "../api";
import { useParams, Link } from "react-router-dom";
export default function ProductPage() {
    const { id } = useParams();
    const [item, setItem] = useState(null);
    const [similar, setSimilar] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        let ignore = false;
        (async () => {
            try {
                const [{ data: p }, { data: s }] = await Promise.all([
                    api.get(`/products/${id}`),
                    api.get(`/products/similar/${id}`)
                ]);
                if (!ignore) {
                    setItem(p);
                    setSimilar(s);
                }
            }
            finally {
                if (!ignore)
                    setLoading(false);
            }
        })();
        return () => { ignore = true; };
    }, [id]);
    if (loading)
        return _jsx("div", { children: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430..." });
    if (!item)
        return _jsx("div", { children: "\u0422\u043E\u0432\u0430\u0440 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D" });
    const mainImg = item.images?.find(i => i.main) || item.images?.[0];
    return (_jsxs("div", { children: [_jsx("h2", { children: item.title }), _jsxs("div", { style: { display: "grid", gap: 12, gridTemplateColumns: "1fr 2fr" }, children: [_jsx("div", { children: _jsx("div", { style: { aspectRatio: "4/3", background: "#f6f6f6", display: "grid", placeItems: "center" }, children: mainImg ? _jsx("img", { src: mainImg.url, alt: item.title, style: { maxWidth: "100%", maxHeight: "100%" } }) : "image" }) }), _jsxs("div", { children: [_jsx("p", { children: item.description }), _jsxs("p", { children: [_jsx("b", { children: "\u0426\u0435\u043D\u0430:" }), " ", item.price] }), _jsx("h3", { children: "\u041F\u043E\u0445\u043E\u0436\u0438\u0435 \u0442\u043E\u0432\u0430\u0440\u044B" }), similar.length === 0 ? _jsx("div", { children: "\u041D\u0435\u0442 \u043F\u043E\u0445\u043E\u0436\u0438\u0445" }) : (_jsx("ul", { children: similar.map(s => (_jsxs("li", { children: [_jsx(Link, { to: `/${s.id}`, children: s.title }), " \u2014 ", s.price] }, s.id))) }))] })] })] }));
}
