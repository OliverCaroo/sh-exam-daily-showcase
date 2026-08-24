import type { Metadata } from 'next';
import './globals.css';

const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1];
const repositoryOwner = process.env.GITHUB_REPOSITORY_OWNER;
const publicBaseUrl = repositoryName && repositoryOwner
  ? `https://${repositoryOwner}.github.io/${repositoryName}/`
  : 'http://localhost:3000/';

export const metadata: Metadata = {
  metadataBase: new URL(publicBaseUrl),
  title: '上海中高考政策日报 Agent｜公开演示',
  description: 'sh-exam-daily 的安全公开演示：查看官方政策采集、核验、分类和日报生成流程，不连接真实 API 或私人数据。',
  keywords: ['Agent', '上海中考', '上海高考', '政策日报', 'Hermes AI', 'WorkBuddy'],
  openGraph: {
    title: '上海中高考政策日报 Agent｜公开演示',
    description: '把分散的官方政策，变成每天可追溯的两份日报。',
    type: 'website',
    locale: 'zh_CN',
    images: [{ url: 'og.png', width: 1731, height: 909, alt: '上海中高考政策日报 Agent 公开安全演示' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '上海中高考政策日报 Agent｜公开演示',
    description: '把分散的官方政策，变成每天可追溯的两份日报。',
    images: ['og.png'],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
