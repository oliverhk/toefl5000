import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '單字大師 - 掌握 5000 必學詞彙',
  description: '終極 iOS 應用，掌握 5000 個必學詞彙。智能學習、練習測驗、進度追蹤。',
  keywords: '詞彙, 英文, 學習, 應用, iOS, 單字, 背單字, TOEIC, IELTS',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
