import './globals.css';
import localFont from 'next/font/local';
import DocsShell from '../components/docs-shell';
import { getDocs, sections } from '../lib/docs.mjs';

const isGitHubPages = process.env.GITHUB_PAGES === 'true';
const basePath = isGitHubPages ? '/mozhi-doc' : '';
const notoTamil = localFont({ src: '../public/fonts/noto-sans-tamil.ttf', variable: '--font-noto-sans-tamil', display: 'swap' });
const inter = localFont({
  src: [{ path: '../public/fonts/inter-variable.woff2', weight: '100 900', style: 'normal' }],
  variable: '--font-inter',
  display: 'swap',
});
const spaceGrotesk = localFont({
  src: [{ path: '../public/fonts/space-grotesk-variable.woff2', weight: '300 700', style: 'normal' }],
  variable: '--font-display',
  display: 'swap',
});
const jetbrainsMono = localFont({
  src: [{ path: '../public/fonts/jetbrains-mono-variable.woff2', weight: '100 800', style: 'normal' }],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  title: { default: 'Introduction · Mozhi Docs', template: '%s · Mozhi Docs' },
  description: 'A small language. A world of possibilities. Explore Mozhi with clear guides, practical examples, and the experimental native toolchain roadmap.',
  icons: { icon: `${basePath}/icon.svg` },
};
export default function RootLayout({ children }) {
  return <html lang="en" data-theme="dark" suppressHydrationWarning className={`${notoTamil.variable} ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}><head><script dangerouslySetInnerHTML={{ __html: `try{document.documentElement.dataset.theme=localStorage.getItem('mozhi-theme')||'dark'}catch{}` }} /></head><body><DocsShell docs={getDocs()} sections={sections}>{children}</DocsShell></body></html>;
}
