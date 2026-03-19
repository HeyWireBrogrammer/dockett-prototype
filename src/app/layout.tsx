import type { Metadata } from 'next';
import '../styles/globals.css';
import { RailNav } from '@/components/shell/RailNav';
import { Sidebar } from '@/components/shell/Sidebar';
import { CerebroProvider } from '@/components/cerebro/CerebroProvider';
import styles from './layout.module.css';

export const metadata: Metadata = {
  title: 'DockeTT — Authorize. Attest. Prove.',
  description: 'Independent compliance infrastructure for enterprise AI agents.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className={styles.shell}>
          <RailNav />
          <Sidebar />
          <main className={styles.main}>
            {children}
          </main>
        </div>
        <CerebroProvider />
      </body>
    </html>
  );
}
