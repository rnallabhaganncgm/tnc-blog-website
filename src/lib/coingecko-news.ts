const BASE_URL = "https://api.coingecko.com/api/v3";

export interface CoinUpdate {
  id: number;
  title: string;
  description: string;
  created_at: string;
  project?: {
    type?: string;
    platform?: string;
  };
}

export async function getCoinUpdates(coinId: string): Promise<CoinUpdate[]> {
  try {
    const res = await fetch(
      `${BASE_URL}/coins/${coinId}/status_updates`,
      {
        headers: {
          "x-cg-demo-api-key": process.env.NEXT_PUBLIC_CG_KEY!,
        },
        cache: "no-store",
      }
    );

    if (!res.ok) return [];

    const data = await res.json();
    return data.status_updates ?? [];
  } catch (err) {
    console.error("CoinGecko updates error:", err);
    return [];
  }
}
