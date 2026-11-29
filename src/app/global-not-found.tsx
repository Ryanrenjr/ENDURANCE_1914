import Link from 'next/link';
import './globals.css';
export const metadata = { title:'404 · ENDURANCE 1914', robots:{index:false,follow:false} };
export default function GlobalNotFound() {
  return <html lang="en"><body><main className="not-found-page"><p className="eyebrow">EARTH NOTES / ENDURANCE 1914</p><h1>Off the chart.</h1><p lang="zh-CN">这片海域没有页面。回到故事，继续远征。</p><p>This page is beyond the chart. Return to the expedition.</p><nav aria-label="Return to documentary"><Link href="/zh/story/">中文纪录片 ↗</Link><Link href="/en/story/">English documentary ↗</Link></nav></main></body></html>;
}
