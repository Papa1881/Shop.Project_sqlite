import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { api } from "../api";
import { Link } from "react-router-dom";
export default function Home() {
    const [count, setCount] = useState(0);
    const [sum, setSum] = useState(0);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        let ignore = false;
        (async () => {
            try {
                const { data } = await api.get("/products");
                if (ignore)
                    return;
                setCount(data.length);
                setSum(data.reduce((acc, p) => acc + Number(p.price || 0), 0));
            }
            finally {
                if (!ignore)
                    setLoading(false);
            }
        })();
        return () => { ignore = true; };
    }, []);
    return (_jsxs("div", { children: [_jsx("h1", { children: "Shop.Client" }), loading ? "Загрузка..." : (_jsxs("p", { children: ["\u0412 \u0431\u0430\u0437\u0435 \u0434\u0430\u043D\u043D\u044B\u0445 \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u0441\u044F ", count, " \u0442\u043E\u0432\u0430\u0440\u043E\u0432 \u043E\u0431\u0449\u0435\u0439 \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C\u044E ", sum] })), _jsxs("div", { style: { display: "flex", gap: 12, marginTop: 16 }, children: [_jsx(Link, { to: "/products-list", children: "\u041F\u0435\u0440\u0435\u0439\u0442\u0438 \u043A \u0441\u043F\u0438\u0441\u043A\u0443 \u0442\u043E\u0432\u0430\u0440\u043E\u0432" }), _jsx("a", { href: "/admin", target: "_blank", rel: "noreferrer", children: "\u041F\u0435\u0440\u0435\u0439\u0442\u0438 \u0432 \u0441\u0438\u0441\u0442\u0435\u043C\u0443 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F" })] })] }));
}
