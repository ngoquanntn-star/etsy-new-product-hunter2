import Stats from '@/components/Stats';
import ProductTable from '@/components/ProductTable';

export default function Home() {
  return (
    <main className="page">
      <aside className="sidebar">
        <div className="logo">EH</div>
        <h1>Etsy Hunter Pro</h1>
        <p>POD research dashboard</p>
        <nav><a className="active">Dashboard</a><a>Search</a><a>Trends</a><a>Favorites</a><a>Settings</a></nav>
      </aside>
      <section className="content">
        <div className="hero card">
          <div>
            <p className="eyebrow">V1 Dashboard</p>
            <h2>Tìm ý tưởng POD mới trên Etsy</h2>
            <p>Nhập keyword để phân tích niche, title, giá, review và điểm cơ hội.</p>
          </div>
          <div className="searchbox">
            <input placeholder="teacher shirt, nurse shirt, funny dad shirt..." defaultValue="teacher shirt" />
            <button>Search</button>
          </div>
        </div>
        <Stats />
        <ProductTable />
      </section>
    </main>
  );
}
