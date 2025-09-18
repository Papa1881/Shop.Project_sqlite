import { useEffect, useState } from "react";
import { api } from "../api";
import { Link } from "react-router-dom";

type Product = { id: string; price: number };

export default function Home() {
  const [count, setCount] = useState<number>(0);
  const [sum, setSum] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    (async () => {
      try {
        const { data } = await api.get<Product[]>("/products");
        if (ignore) return;
        setCount(data.length);
        setSum(data.reduce((acc, p) => acc + Number(p.price || 0), 0));
      } finally {
        if (!ignore) setLoading(false);
      }
    })();
    return () => { ignore = true; };
  }, []);

  return (
    <div>
      <h1>Shop.Client</h1>
      {loading ? "Загрузка..." : (
        <p>В базе данных находится {count} товаров общей стоимостью {sum}</p>
      )}
      <div style={{display:"flex", gap:12, marginTop:16}}>
        <Link to="/products-list">Перейти к списку товаров</Link>
        <a href="/admin" target="_blank" rel="noreferrer">Перейти в систему администрирования</a>
      </div>
    </div>
  );
}
