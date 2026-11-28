import type { Metadata } from 'next';
import '../globals.css';
export const metadata: Metadata = { title: 'ENDURANCE 1914 · EARTH NOTES', description: '冰封之路 · An interactive Antarctic documentary.', icons: { icon: '/icon.svg' } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
