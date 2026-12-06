export const metadata = { title: '四戸村カウンター (Arkor × Durable Objects)' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="ja"><body style={{fontFamily:'system-ui',maxWidth:560,margin:'48px auto',padding:16}}>{children}</body></html>);
}
