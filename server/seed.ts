import bcrypt from 'bcrypt';
import { db } from './db';
import { users, categories, posts } from '@shared/schema';
import { sql } from 'drizzle-orm';

async function seed() {
  // Hash password
  const hashedPassword = await bcrypt.hash('112112', 10);
  
  // Create admin user
  const [admin] = await db
    .insert(users)
    .values({
      username: 'calebosky',
      password: hashedPassword,
      email: 'admin@acheknews.com',
      firstName: 'Admin',
      lastName: 'User',
      role: 'admin',
      emailVerified: true,
    })
    .onConflictDoUpdate({
      target: users.username,
      set: {
        password: hashedPassword,
        role: 'admin',
      },
    })
    .returning();
  
  console.log('✓ Admin user created/updated: calebosky');
  
  // Create test categories
  const testCategories = [
    { name: 'Politics', slug: 'politics', description: 'Political news and analysis', postCount: 0 },
    { name: 'Business', slug: 'business', description: 'Business and economy news', postCount: 0 },
    { name: 'Technology', slug: 'technology', description: 'Tech news and innovations', postCount: 0 },
    { name: 'Sports', slug: 'sports', description: 'Sports news and updates', postCount: 0 },
    { name: 'Entertainment', slug: 'entertainment', description: 'Entertainment and culture', postCount: 0 }
  ];
  
  for (const cat of testCategories) {
    await db
      .insert(categories)
      .values(cat)
      .onConflictDoNothing();
  }
  
  console.log('✓ Categories created');
  
  // Get first category for posts
  const [category] = await db.select().from(categories).limit(1);
  
  if (!category) {
    console.error('No category found!');
    return;
  }
  
  // Create test posts
  const testPosts = [
    {
      title: 'African Tech Summit 2025: Innovation Meets Opportunity',
      slug: 'african-tech-summit-2025',
      content: 'The African Tech Summit 2025 brings together the brightest minds in technology from across the continent. This year\'s event focuses on AI, blockchain, and sustainable tech solutions for African challenges. Industry leaders from Nigeria, Kenya, South Africa, and beyond are showcasing groundbreaking innovations that promise to transform the continent\'s digital landscape.',
      excerpt: 'Africa\'s premier tech event showcases groundbreaking innovations',
      authorId: admin.id,
      categoryId: category.id,
      status: 'approved',
      featured: true,
      views: Math.floor(Math.random() * 5000),
      likes: Math.floor(Math.random() * 200),
      readingTime: 5,
      language: 'en',
    },
    {
      title: 'New Trade Agreement Boosts African Economy',
      slug: 'new-trade-agreement-boosts-economy',
      content: 'A landmark trade agreement signed by 15 African nations is expected to boost intra-continental trade by 40% over the next five years. The agreement removes tariffs on key commodities and streamlines customs procedures, making it easier for businesses to operate across borders.',
      excerpt: '15 nations unite for economic growth',
      authorId: admin.id,
      categoryId: category.id,
      status: 'approved',
      trending: true,
      views: Math.floor(Math.random() * 5000),
      likes: Math.floor(Math.random() * 200),
      readingTime: 4,
      language: 'en',
    },
    {
      title: 'African Startups Raise Record $5 Billion in 2025',
      slug: 'african-startups-record-funding',
      content: 'African tech startups have raised a record-breaking $5 billion in venture capital funding this year, with fintech and healthtech leading the way. Nigeria, Kenya, and South Africa dominate the funding landscape, attracting both local and international investors.',
      excerpt: 'Record year for African tech ecosystem',
      authorId: admin.id,
      categoryId: category.id,
      status: 'approved',
      featured: true,
      views: Math.floor(Math.random() * 5000),
      likes: Math.floor(Math.random() * 200),
      readingTime: 6,
      language: 'en',
    },
    {
      title: 'Clean Energy Revolution Transforms Rural Communities',
      slug: 'clean-energy-revolution',
      content: 'Solar-powered mini-grids are bringing electricity to thousands of rural African communities, transforming lives and creating new economic opportunities. The initiative aims to power 10 million homes by 2026, providing clean, affordable energy to previously underserved areas.',
      excerpt: 'Solar power brings light to rural Africa',
      authorId: admin.id,
      categoryId: category.id,
      status: 'approved',
      views: Math.floor(Math.random() * 5000),
      likes: Math.floor(Math.random() * 200),
      readingTime: 5,
      language: 'en',
    },
    {
      title: 'African Football League Finals Draw Global Attention',
      slug: 'african-football-league-finals',
      content: 'The inaugural African Football League finals have captured worldwide attention, with record viewership numbers. The tournament showcases Africa\'s best club teams competing for continental glory, elevating the profile of African football on the global stage.',
      excerpt: 'Continental football at its finest',
      authorId: admin.id,
      categoryId: category.id,
      status: 'approved',
      trending: true,
      views: Math.floor(Math.random() * 5000),
      likes: Math.floor(Math.random() * 200),
      readingTime: 4,
      language: 'en',
    },
    {
      title: 'Education Tech Platform Reaches 1 Million Students',
      slug: 'edtech-platform-milestone',
      content: 'A homegrown education technology platform has reached a milestone of serving over 1 million African students. The platform offers free digital learning resources in multiple African languages, democratizing access to quality education across the continent.',
      excerpt: 'Digital learning transforms African education',
      authorId: admin.id,
      categoryId: category.id,
      status: 'approved',
      views: Math.floor(Math.random() * 5000),
      likes: Math.floor(Math.random() * 200),
      readingTime: 5,
      language: 'en',
    },
    {
      title: 'African Musicians Top Global Charts',
      slug: 'african-musicians-global-success',
      content: 'African artists are dominating global music charts, with Afrobeats and Amapiano gaining unprecedented international recognition. Streaming numbers show African music consumption up 300% globally, with artists like Burna Boy, Wizkid, and Tems leading the charge.',
      excerpt: 'African sound conquers the world',
      authorId: admin.id,
      categoryId: category.id,
      status: 'approved',
      featured: true,
      views: Math.floor(Math.random() * 5000),
      likes: Math.floor(Math.random() * 200),
      readingTime: 4,
      language: 'en',
    },
    {
      title: 'Healthcare Innovation Saves Lives Across Continent',
      slug: 'healthcare-innovation-saves-lives',
      content: 'A revolutionary mobile health app is connecting rural communities with doctors, saving lives through early diagnosis and treatment. The app has already served over 500,000 patients, providing telemedicine services and health education to underserved populations.',
      excerpt: 'Mobile health brings doctors to remote areas',
      authorId: admin.id,
      categoryId: category.id,
      status: 'approved',
      views: Math.floor(Math.random() * 5000),
      likes: Math.floor(Math.random() * 200),
      readingTime: 5,
      language: 'en',
    },
    {
      title: 'African Cuisine Gains Michelin Recognition',
      slug: 'african-cuisine-michelin-stars',
      content: 'Several African restaurants have earned their first Michelin stars, putting African cuisine on the global fine dining map. Chefs celebrate the recognition of traditional recipes and techniques, showcasing the diversity and richness of African culinary heritage.',
      excerpt: 'African flavors earn Michelin acclaim',
      authorId: admin.id,
      categoryId: category.id,
      status: 'approved',
      views: Math.floor(Math.random() * 5000),
      likes: Math.floor(Math.random() * 200),
      readingTime: 4,
      language: 'en',
    },
    {
      title: 'Green Tech Initiative Combats Climate Change',
      slug: 'green-tech-climate-initiative',
      content: 'A pan-African green technology initiative is developing innovative solutions to combat climate change. The program focuses on sustainable agriculture, water conservation, and renewable energy, positioning Africa as a leader in climate innovation.',
      excerpt: 'African innovation leads climate fight',
      authorId: admin.id,
      categoryId: category.id,
      status: 'approved',
      views: Math.floor(Math.random() * 5000),
      likes: Math.floor(Math.random() * 200),
      readingTime: 5,
      language: 'en',
    }
  ];
  
  for (const post of testPosts) {
    await db
      .insert(posts)
      .values(post)
      .onConflictDoNothing();
  }
  
  console.log('✓ 10 test posts created');
  console.log('\n🎉 Seed completed successfully!');
  console.log('\nAdmin credentials:');
  console.log('  Username: calebosky');
  console.log('  Password: 112112');
}

seed().catch(console.error).finally(() => process.exit(0));
