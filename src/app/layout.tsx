/* eslint-disable react-refresh/only-export-components */
import type { Metadata } from 'next';
import '../index.css';

export const metadata: Metadata = {
  title: 'QuestAfrika',
  description: 'Practical technology across robotics, drones, and renewable energy.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
