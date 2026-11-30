/** Minimal markdown subset (#, ##, ###, "- " items, paragraphs) for verbatim legal text. Text is rendered as text, never HTML. */
export function Markdown({source}: {source: string}) {
  const blocks = source.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  const out: React.ReactNode[] = [];
  let items: string[] = [];
  const flush = () => {
    if (items.length) out.push(<ul key={`ul${out.length}`}>{items.map((t, i) => <li key={i}>{t}</li>)}</ul>);
    items = [];
  };
  for (const b of blocks) {
    if (b.startsWith('- ')) { items.push(b.slice(2)); continue; }
    flush();
    const k = `b${out.length}`;
    if (b.startsWith('### ')) out.push(<h3 key={k}>{b.slice(4)}</h3>);
    else if (b.startsWith('## ')) out.push(<h2 key={k}>{b.slice(3)}</h2>);
    else if (b.startsWith('# ')) out.push(<h2 key={k}>{b.slice(2)}</h2>);
    else out.push(<p key={k}>{b}</p>);
  }
  flush();
  return <>{out}</>;
}
