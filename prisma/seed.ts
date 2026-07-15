import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Load Admin configurations
  const adminEmail = process.env.ADMIN_EMAIL || "admin@socialnest.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "AdminSocialNest2026!";
  const adminName = process.env.ADMIN_NAME || "SocialNest Admin";
  const adminPhone = process.env.ADMIN_PHONE || "+2349135329499";

  // Check if admin already exists
  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash(adminPassword, 10);
    await prisma.user.create({
      data: {
        name: adminName,
        email: adminEmail,
        password: hashedPassword,
        phone: adminPhone,
        role: "ADMIN",
        status: "ACTIVE",
        walletBalance: 0.0,
      },
    });
    console.log(`Admin user created: ${adminEmail}`);
    console.log(`Password: ${adminPassword} (Please change on first login)`);
  } else {
    console.log(`Admin user already exists: ${adminEmail}`);
  }

  // Seed sample Digital Accounts
  const countAccounts = await prisma.digitalAccount.count();
  if (countAccounts === 0) {
    await prisma.digitalAccount.createMany({
      data: [
        {
          platform: "Instagram",
          accountType: "10k Followers | High Engagement | Aged 2021",
          description: "Fully active Instagram account in the fashion/lifestyle niche. Clean history, no policy violations, ready to be rebranded.",
          price: 25000.0,
          credentials: "Username: @insta_lifestyle_2021\nPassword: InstaSecurePass2026!\nLinked Email: lifestyle2021@mail.com\nEmail Pass: LifestyleEmail2026!",
          status: "AVAILABLE",
        },
        {
          platform: "TikTok",
          accountType: "5k Followers | Creator Fund Eligible | US Location",
          description: "US-registered TikTok account, eligible for the TikTok Creator Fund. Ideal for monetization. Clean history.",
          price: 15000.0,
          credentials: "Username: @us_creator_tiktok\nPassword: TikTokUSSecurePass12!\nLinked Email: uscreator@mail.com\nEmail Pass: USCreatorMail99!",
          status: "AVAILABLE",
        },
        {
          platform: "YouTube",
          accountType: "Monetized Channel | 1.2k Subs | Clean Copyright",
          description: "Fully monetized YouTube channel. 1,200 organic subscribers, completed 4,000 watch hours, no active strikes, AdSense ready.",
          price: 45000.0,
          credentials: "Channel Link: youtube.com/c/MonetizedSampleChannel\nOwner Email: sampleytowner@gmail.com\nPassword: YTChannelPass2026!\nRecovery Email: ytbackup2026@gmail.com",
          status: "AVAILABLE",
        },
        {
          platform: "Twitter",
          accountType: "1k Followers | Aged 2018 | Crypto Niche",
          description: "High-quality aged Twitter/X account registered in 2018. Perfect for crypto, Web3, or tech branding. Organic followers.",
          price: 10000.0,
          credentials: "Username: @crypto_aged18\nPassword: TwitterCryptoSecure99\nLinked Phone: +2349135329499\nLinked Email: cryptotwit18@mail.com",
          status: "AVAILABLE",
        },
      ],
    });
    console.log("Sample digital accounts seeded successfully.");
  } else {
    console.log("Digital accounts already exist, skipping seed.");
  }

  console.log("Seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("Error during seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
