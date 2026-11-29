import { siteMetadata } from '@/lib/site-metadata';
import '../globals.css';
export const metadata = { ...siteMetadata('en'), icons: { icon: '/icon.svg' } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
