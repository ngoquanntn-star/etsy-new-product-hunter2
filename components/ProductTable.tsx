import { products } from '@/lib/data';

export default function ProductTable() {
  return (
    <div className="card table-wrap">
      <div className="section-head">
        <div>
          <h2>New Etsy POD Ideas</h2>
          <p>Demo data V1. V2 sẽ kết nối dữ liệu thật.</p>
        </div>
        <button className="ghost">Export CSV</button>
      </div>
      <table>
        <thead>
          <tr><th>Product</th><th>Niche</th><th>Price</th><th>Shop</th><th>Reviews</th><th>Listed</th><th>AI Score</th></tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td><b>{p.title}</b><div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div></td>
              <td>{p.niche}</td><td>{p.price}</td><td>{p.shop}</td><td>{p.reviews}</td><td>{p.listed}</td><td><strong className="score">{p.score}</strong></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
