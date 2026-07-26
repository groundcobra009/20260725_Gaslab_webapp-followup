import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

const title = "セミナーご参加ありがとうございました｜GAS LAB";
const description =
  "2026年7月25日開催「政府統計×AIで地域を可視化！e-Stat医療データ分析Webアプリ」の参加者向けフォローアップページです。";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    metadataBase: new URL(origin),
    title,
    description,
    openGraph: {
      title,
      description:
        "セミナーのアーカイブ動画とGitHubリポジトリをご覧いただけます。",
      type: "website",
      locale: "ja_JP",
      images: [
        {
          url: `${origin}/og.png`,
          width: 1733,
          height: 909,
          alt: "政府統計×AIで地域を可視化 セミナーフォローアップ",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description:
        "セミナーのアーカイブ動画とGitHubリポジトリをご覧いただけます。",
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
