import { useEffect, useState } from "react";
import { api } from "../api";
import { useParams, Link } from "react-router-dom";

type Image = { url: string; main?: boolean };
type Product = { id: string; title: string; description?: string; price: number; images?: Image[] };

export default function ProductPage() {
  const { id } = useParams();
  const [item, setItem] = useState<Product | null>(null);
  const [similar, setSimilar] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    (async () => {
      try {
        const [{ data: p }, { data: s }] = await Promise.all([
          api.get<Product>(`/products/${id}`),
          api.get<Product[]>(`/products/similar/${id}`)
        ]);
        if (!ignore) { setItem(p); setSimilar(s); }
      } finally {
        if (!ignore) setLoading(false);
      }
    })();
    return () => { ignore = true; };
  }, [id]);

  if (loading) return <div>Загрузка...</div>;
  if (!item) return <div>Товар не найден</div>;

  const mainImg = item.images?.find(i => i.main) || item.images?.[0];

  return (
    <div>
      <h2>{item.title}</h2>
      <div style={{display:"grid", gap:12, gridTemplateColumns:"1fr 2fr"}}>
        <div>
          <div style={{aspectRatio:"4/3", background:"#f6f6f6", display:"grid", placeItems:"center"}}>
            {mainImg ? <img src={mainImg.url} alt={item.title} style={{maxWidth:"100%", maxHeight:"100%"}} /> : "image"}
          </div>
        </div>
        <div>
          <p>{item.description}</p>
          <p><b>Цена:</b> {item.price}</p>
          <h3>Похожие товары</h3>
          {similar.length === 0 ? <div>Нет похожих</div> : (
            <ul>
              {similar.map(s => (
                <li key={s.id}>
                  <Link to={`/${s.id}`}>{s.title}</Link> — {s.price}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
