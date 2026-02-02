export const coins = Array.from({ length: 50 }, (_, i) => ({
  name: `Crypto Coin ${i + 1}`,
  symbol: `C${i + 1}`,
  icon: "https://cryptologos.cc/logos/bitcoin-btc-logo.png",
  price: (Math.random() * 50000 + 1).toFixed(2),
  h24: +(Math.random() * 20 - 10).toFixed(2),
  d7: +(Math.random() * 30 - 15).toFixed(2),
  d30: +(Math.random() * 50 - 25).toFixed(2),
  marketCap: `$${(Math.random() * 500).toFixed(2)}B`,
  volume: `$${(Math.random() * 50).toFixed(2)}B`,
  ath: `$${(Math.random() * 60000).toFixed(2)}`,
  athChange: +(Math.random() * -90).toFixed(2),
}));
