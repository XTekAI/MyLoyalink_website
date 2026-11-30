export function headingId(text: string) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function markdownHeadings(source: string) {
  return source.replace(/\r\n?/g, '\n').split('\n').filter(line => line.startsWith('## ')).map(line => ({text: line.slice(3), id: headingId(line.slice(3))}));
}

/** Safe inline formatting for the original policy's emphasis and links. Never renders raw HTML. */
function inline(text: string): React.ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(link[2]) ? <a key={i} href={link[2]}>{link[1]}</a> : link[1];
    return part;
  });
}

/** Minimal markdown subset for verbatim legal content. */
export function Markdown({source}: {source: string}) {
  const blocks = source.replace(/\r\n?/g, '\n').split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  const out: React.ReactNode[] = [];
  let items: string[] = [];
  const flush = () => {
    if (items.length) out.push(<ul key={`ul${out.length}`}>{items.map((t, i) => <li key={i}>{inline(t)}</li>)}</ul>);
    items = [];
  };
  for (const b of blocks) {
    if (b.startsWith('- ')) { items.push(b.slice(2)); continue; }
    flush();
    const k = `b${out.length}`;
    if (b.startsWith('### ')) out.push(<h3 key={k} id={headingId(b.slice(4))}>{inline(b.slice(4))}</h3>);
    else if (b.startsWith('## ')) out.push(<h2 key={k} id={headingId(b.slice(3))}>{inline(b.slice(3))}</h2>);
    else if (b.startsWith('# ')) out.push(<h2 key={k} id={headingId(b.slice(2))}>{inline(b.slice(2))}</h2>);
    else out.push(<p key={k}>{inline(b)}</p>);
  }
  flush();
  return <>{out}</>;
}
