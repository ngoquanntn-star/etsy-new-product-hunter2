import { stats } from '@/lib/data';
export default function Stats(){return <div className="stats">{stats.map(s=><div className="card stat" key={s.label}><p>{s.label}</p><h3>{s.value}</h3><span>{s.note}</span></div>)}</div>}
