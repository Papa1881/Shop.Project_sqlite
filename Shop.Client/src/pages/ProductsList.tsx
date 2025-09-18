import { useEffect, useState } from "react";
import { api } from "../api";
import { Link } from "react-router-dom";

type Product = { id: string; title: string; price: number };

export default function ProductsList() {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    (async () => {
      try {
        const { data } = await api.get<Product[]>("/products");
        if (!ignore) setItems(data);
      } finally {
        if (!ignore) setLoading(false);
      }
    })();
    return () => { ignore = true; };
  }, []);

  return (
    <div>
      <h2>Список товаров ({items.length})</h2>
      {loading ? "Загрузка..." : (
        <ul style={{display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:16}}>
          {items.map(p => (
            <li key={p.id} style={{border:"1px solid #eee", padding:12, borderRadius:8}}>
              <Link to={`/${p.id}`}><h3 style={{margin:"8px 0"}}>{p.title}</h3></Link>
              <Link to={`/${p.id}`}>
                <div style={{aspectRatio:"4/3", background:"#f6f6f6", display:"grid", placeItems:"center"}}>
                  <span>image</span>
                </div>
              </Link>
              <div style={{marginTop:8}}>Цена: {p.price}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
