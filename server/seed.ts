import { db } from "./db";
import { users, wallets, transactions, posts } from "@shared/schema";

async function seed() {
  console.log("Seeding database...");

  const demoUser = await db.insert(users).values({
    username: "aminh",
    displayName: "Amin H",
    bio: "PayPair Member",
    avatar: "https://github.com/shadcn.png",
    followers: 8500,
    following: 342,
  }).returning();

  const cozomo = await db.insert(users).values({
    username: "CozomoMedici",
    displayName: "Cozomo de'Medici",
    bio: "SME '26",
    avatar: "/assets/IMG_5005_1767038848058.jpg",
    followers: 50000,
    following: 120,
  }).returning();

  const vitalik = await db.insert(users).values({
    username: "vitalkik",
    displayName: "vitalkik.eth",
    avatar: "/assets/IMG_5006_1767039162805.PNG",
    followers: 120000,
    following: 250,
  }).returning();

  const demoWallet = await db.insert(wallets).values({
    userId: demoUser[0].id,
    balance: "1219.75",
    currency: "USDC",
  }).returning();

  await db.insert(transactions).values([
    {
      walletId: demoWallet[0].id,
      type: "credit",
      amount: "250.00",
      description: "Received from Coinbase",
      emoji: "CB",
    },
    {
      walletId: demoWallet[0].id,
      type: "debit",
      amount: "5.75",
      description: "Coffee at Brew Haven",
      emoji: "☕",
    },
    {
      walletId: demoWallet[0].id,
      type: "debit",
      amount: "24.50",
      description: "Lunch at The Grill",
      emoji: "🍔",
    },
    {
      walletId: demoWallet[0].id,
      type: "debit",
      amount: "32.00",
      description: "Dinner - Pizza Palace",
      emoji: "🍕",
    },
    {
      walletId: demoWallet[0].id,
      type: "debit",
      amount: "100.00",
      description: "Sent to Alice",
      recipient: "Alice",
    },
    {
      walletId: demoWallet[0].id,
      type: "debit",
      amount: "18.99",
      description: "Ramen - Tokyo Express",
      emoji: "🍜",
    },
  ]);

  await db.insert(posts).values([
    {
      userId: cozomo[0].id,
      content: "Ethereum's roadmap is centering around rollups. The next phase will be crucial for scalability.",
      likes: 2400,
      comments: 182,
      reposts: 540,
    },
    {
      userId: vitalik[0].id,
      content: "Ethereum's data availability layer is scaling faster than expected. The blob market is stabilizing and L2 fees are at all-time lows.",
      image: "/assets/669f0c2991541075936aa5b8_What_is_ETH__1767039411155.png",
      likes: 5200,
      comments: 890,
      reposts: 1200,
    },
  ]);

  console.log("Database seeded successfully!");
}

seed().catch(console.error).finally(() => process.exit(0));
