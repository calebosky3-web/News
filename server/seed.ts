
import bcrypt from 'bcrypt';
import { db } from './db';
import { users, categories, posts, siteSettings } from '@shared/schema';

async function seed() {
  console.log('🌱 Starting database seed...');
  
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
  
  console.log('✓ Admin user created/updated: calebosky / 112112');
  
  // Create categories
  const testCategories = [
    { name: 'Politics', slug: 'politics', description: 'Political news and analysis', postCount: 0 },
    { name: 'Business', slug: 'business', description: 'Business and economy news', postCount: 0 },
    { name: 'Technology', slug: 'technology', description: 'Tech news and innovations', postCount: 0 },
    { name: 'Sports', slug: 'sports', description: 'Sports news and updates', postCount: 0 },
    { name: 'Entertainment', slug: 'entertainment', description: 'Entertainment and culture', postCount: 0 },
    { name: 'Health', slug: 'health', description: 'Health and wellness', postCount: 0 },
    { name: 'Education', slug: 'education', description: 'Education news', postCount: 0 }
  ];
  
  for (const cat of testCategories) {
    await db
      .insert(categories)
      .values(cat)
      .onConflictDoNothing();
  }
  
  console.log('✓ Categories created');
  
  const allCategories = await db.select().from(categories);
  
  // Create 10 diverse sample posts
  const samplePosts = [
    {
      title: 'African Tech Startups Raise Record $5 Billion in 2025',
      slug: 'african-tech-startups-record-funding-2025',
      content: `<h2>A Historic Year for African Innovation</h2>
      
<p>African tech startups have shattered previous records by raising an unprecedented $5 billion in venture capital funding this year. This milestone marks a turning point for the continent's technology sector, with fintech and healthtech leading the charge.</p>

<p>Nigeria, Kenya, and South Africa continue to dominate the funding landscape, attracting both local and international investors. The surge in investment reflects growing confidence in Africa's digital economy and its potential to solve unique challenges through innovative solutions.</p>

<h3>Key Sectors Driving Growth</h3>

<p>Fintech remains the leading sector, accounting for 40% of total funding. Companies developing mobile payment solutions, digital banking platforms, and blockchain-based services are particularly attractive to investors.</p>

<p>Healthtech follows closely with 25% of funding, as startups develop telemedicine platforms, diagnostic tools, and healthcare management systems tailored to African markets.</p>

<h3>Looking Ahead</h3>

<p>Industry experts predict this is just the beginning. With a young, tech-savvy population and increasing internet penetration, Africa is poised to become a global innovation hub.</p>`,
      excerpt: 'Record-breaking year for African tech ecosystem as startups attract unprecedented investment',
      authorId: admin.id,
      categoryId: allCategories.find(c => c.slug === 'technology')?.id || allCategories[0].id,
      status: 'approved',
      featured: true,
      views: 5420,
      likes: 234,
      readingTime: 6,
      language: 'en',
      featuredImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=600&fit=crop'
    },
    {
      title: 'Clean Energy Revolution Transforms Rural Communities',
      slug: 'clean-energy-revolution-rural-africa',
      content: `<h2>Bringing Light to Rural Africa</h2>

<p>Solar-powered mini-grids are revolutionizing life in thousands of rural African communities. The initiative, which aims to power 10 million homes by 2026, is providing clean, affordable energy to previously underserved areas.</p>

<p>These off-grid solutions are not just providing electricity – they're creating new economic opportunities, enabling children to study after dark, and powering small businesses that were previously impossible.</p>

<h3>Impact Stories</h3>

<p>In rural Kenya, small businesses are flourishing thanks to reliable electricity. Farmers can now refrigerate produce, extending shelf life and reducing waste. Small shops stay open later, increasing income opportunities.</p>

<p>The environmental impact is equally significant. By replacing kerosene lamps and diesel generators, these solar systems are reducing carbon emissions while improving air quality and health outcomes.</p>`,
      excerpt: 'Solar power brings light and opportunity to rural Africa',
      authorId: admin.id,
      categoryId: allCategories.find(c => c.slug === 'business')?.id || allCategories[0].id,
      status: 'approved',
      trending: true,
      views: 4890,
      likes: 198,
      readingTime: 5,
      language: 'en',
      featuredImage: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&h=600&fit=crop'
    },
    {
      title: 'African Football League Finals Draw Global Attention',
      slug: 'african-football-league-finals-2025',
      content: `<h2>Continental Football at Its Finest</h2>

<p>The inaugural African Football League finals have captured worldwide attention, with record viewership numbers exceeding all expectations. The tournament is showcasing Africa's best club teams competing for continental glory.</p>

<p>With a combined prize pool of $100 million, the competition has elevated the profile of African football on the global stage. International scouts from Europe and Asia have been present throughout the tournament, highlighting the exceptional talent on display.</p>

<h3>Historic Moments</h3>

<p>The finals have been filled with memorable moments, from spectacular goals to dramatic comebacks. The level of play has impressed football fans worldwide, with many calling for increased investment in African football infrastructure.</p>`,
      excerpt: 'Inaugural African Football League showcases continental talent',
      authorId: admin.id,
      categoryId: allCategories.find(c => c.slug === 'sports')?.id || allCategories[0].id,
      status: 'approved',
      trending: true,
      views: 6234,
      likes: 312,
      readingTime: 4,
      language: 'en',
      featuredImage: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&h=600&fit=crop'
    },
    {
      title: 'Education Tech Platform Reaches 1 Million Students',
      slug: 'edtech-platform-milestone-africa',
      content: `<h2>Democratizing Education Access</h2>

<p>A homegrown education technology platform has reached a significant milestone of serving over 1 million African students. The platform offers free digital learning resources in multiple African languages, breaking down barriers to quality education.</p>

<p>The success of this platform demonstrates the power of technology to democratize education access. Students in remote areas can now access the same quality educational content as those in major cities.</p>

<h3>Features and Impact</h3>

<p>The platform provides interactive lessons, practice exercises, and real-time feedback. Teachers can track student progress and identify areas where additional support is needed.</p>

<p>Studies show that students using the platform have improved their test scores by an average of 30%, with the greatest improvements seen among students in underserved communities.</p>`,
      excerpt: 'Digital learning platform transforms African education landscape',
      authorId: admin.id,
      categoryId: allCategories.find(c => c.slug === 'education')?.id || allCategories[0].id,
      status: 'approved',
      featured: true,
      views: 3890,
      likes: 167,
      readingTime: 5,
      language: 'en',
      featuredImage: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&h=600&fit=crop'
    },
    {
      title: 'African Musicians Dominate Global Charts',
      slug: 'african-music-global-success-2025',
      content: `<h2>The African Sound Conquers the World</h2>

<p>African artists are dominating global music charts as Afrobeats and Amapiano gain unprecedented international recognition. Streaming numbers show African music consumption up 300% globally over the past year.</p>

<p>Artists like Burna Boy, Wizkid, and Tems are leading the charge, with their music featured in major Hollywood films and international advertising campaigns. The unique sound of African music is resonating with audiences worldwide.</p>

<h3>Cultural Impact</h3>

<p>This musical revolution is doing more than just entertaining – it's changing perceptions of Africa globally. Young Africans are proudly embracing their cultural heritage, while international audiences are discovering the rich diversity of African music.</p>

<p>The success is also creating economic opportunities, with music tourism to Africa increasing significantly as international fans seek to experience African music culture firsthand.</p>`,
      excerpt: 'African music takes the world by storm with Afrobeats and Amapiano',
      authorId: admin.id,
      categoryId: allCategories.find(c => c.slug === 'entertainment')?.id || allCategories[0].id,
      status: 'approved',
      featured: true,
      views: 5678,
      likes: 289,
      readingTime: 4,
      language: 'en',
      featuredImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&h=600&fit=crop'
    },
    {
      title: 'Healthcare Innovation Saves Lives Across Continent',
      slug: 'healthcare-innovation-mobile-health-africa',
      content: `<h2>Mobile Health Revolution</h2>

<p>A revolutionary mobile health app is connecting rural communities with doctors, saving lives through early diagnosis and treatment. The app has already served over 500,000 patients across 20 African countries.</p>

<p>The platform provides telemedicine services, health education, and medication delivery to underserved populations. By leveraging mobile technology, the app is overcoming traditional barriers to healthcare access.</p>

<h3>Success Stories</h3>

<p>In remote villages, patients who once had to travel days to see a doctor can now receive consultations within hours. Early detection of serious conditions has increased dramatically, leading to better health outcomes.</p>

<p>The app also provides AI-powered symptom checkers and connects patients with specialists across the continent, ensuring access to the best possible care regardless of location.</p>`,
      excerpt: 'Mobile health app brings medical care to remote African communities',
      authorId: admin.id,
      categoryId: allCategories.find(c => c.slug === 'health')?.id || allCategories[0].id,
      status: 'approved',
      views: 4123,
      likes: 178,
      readingTime: 5,
      language: 'en',
      featuredImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=600&fit=crop'
    },
    {
      title: 'New Trade Agreement Boosts African Economy',
      slug: 'african-trade-agreement-economic-growth',
      content: `<h2>Historic Economic Partnership</h2>

<p>A landmark trade agreement signed by 15 African nations is expected to boost intra-continental trade by 40% over the next five years. The agreement removes tariffs on key commodities and streamlines customs procedures.</p>

<p>This historic partnership makes it easier for businesses to operate across borders, potentially creating millions of new jobs and significantly boosting GDP across participating nations.</p>

<h3>Economic Impact</h3>

<p>Economists predict the agreement will add $50 billion to Africa's combined GDP within three years. Small and medium enterprises will benefit most, gaining access to larger markets and new opportunities.</p>

<p>The agreement also includes provisions for digital trade, intellectual property protection, and investment protection, creating a more favorable environment for business growth and innovation.</p>`,
      excerpt: '15 nations unite for unprecedented economic cooperation',
      authorId: admin.id,
      categoryId: allCategories.find(c => c.slug === 'politics')?.id || allCategories[0].id,
      status: 'approved',
      trending: true,
      views: 3456,
      likes: 145,
      readingTime: 4,
      language: 'en',
      featuredImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=600&fit=crop'
    },
    {
      title: 'African Cuisine Gains International Recognition',
      slug: 'african-cuisine-michelin-stars-2025',
      content: `<h2>A Culinary Revolution</h2>

<p>Several African restaurants have earned their first Michelin stars, putting African cuisine on the global fine dining map. Chefs are celebrating the recognition of traditional recipes and cooking techniques that have been passed down through generations.</p>

<p>This recognition is not just about individual restaurants – it's about celebrating the diversity and richness of African culinary heritage. From West African jollof to East African ugali, African cuisine is finally getting the recognition it deserves.</p>

<h3>Rising Stars</h3>

<p>Young African chefs are leading this culinary revolution, combining traditional techniques with modern presentation. They're creating innovative dishes that honor their heritage while appealing to contemporary tastes.</p>

<p>The success is also boosting culinary tourism to Africa, with food enthusiasts traveling from around the world to experience authentic African cuisine in its homeland.</p>`,
      excerpt: 'African flavors earn prestigious Michelin recognition',
      authorId: admin.id,
      categoryId: allCategories.find(c => c.slug === 'entertainment')?.id || allCategories[0].id,
      status: 'approved',
      views: 2890,
      likes: 123,
      readingTime: 4,
      language: 'en',
      featuredImage: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=600&fit=crop'
    },
    {
      title: 'Green Tech Initiative Combats Climate Change',
      slug: 'green-tech-climate-initiative-africa',
      content: `<h2>Leading the Climate Fight</h2>

<p>A pan-African green technology initiative is developing innovative solutions to combat climate change. The program focuses on sustainable agriculture, water conservation, and renewable energy.</p>

<p>Africa, despite contributing the least to global emissions, is one of the most vulnerable regions to climate change. This initiative positions the continent as a leader in climate innovation rather than just a victim of climate change.</p>

<h3>Innovative Solutions</h3>

<p>Projects include drought-resistant crop development, efficient irrigation systems, and carbon capture technologies. These solutions are specifically designed for African conditions and challenges.</p>

<p>The initiative is also creating jobs in the green economy, training thousands of young Africans in sustainable technologies and environmental management.</p>`,
      excerpt: 'African innovation leads the fight against climate change',
      authorId: admin.id,
      categoryId: allCategories.find(c => c.slug === 'technology')?.id || allCategories[0].id,
      status: 'approved',
      views: 3234,
      likes: 156,
      readingTime: 5,
      language: 'en',
      featuredImage: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1200&h=600&fit=crop'
    },
    {
      title: 'African Fashion Week Takes Paris by Storm',
      slug: 'african-fashion-week-paris-2025',
      content: `<h2>African Fashion on the Global Stage</h2>

<p>African Fashion Week in Paris has become one of the most anticipated events in the global fashion calendar. This year's event showcased designers from 25 African countries, presenting collections that blend traditional craftsmanship with contemporary design.</p>

<p>International fashion houses are taking notice, with several announcing partnerships with African designers. The event is not just about fashion – it's about changing the narrative around African creativity and craftsmanship.</p>

<h3>Cultural Impact</h3>

<p>African prints and textiles are now featured in collections by major international brands. This recognition is creating economic opportunities for textile producers and craftspeople across the continent.</p>

<p>Young African designers are gaining international followings, with their designs worn by celebrities and featured in major fashion publications worldwide.</p>`,
      excerpt: 'African designers showcase creativity at premier fashion event',
      authorId: admin.id,
      categoryId: allCategories.find(c => c.slug === 'entertainment')?.id || allCategories[0].id,
      status: 'approved',
      views: 2567,
      likes: 198,
      readingTime: 4,
      language: 'en',
      featuredImage: 'https://images.unsplash.com/photo-1558769132-cb1aea8f5169?w=1200&h=600&fit=crop'
    }
  ];
  
  for (const post of samplePosts) {
    await db
      .insert(posts)
      .values(post)
      .onConflictDoNothing();
  }
  
  console.log('✓ 10 diverse sample posts created');
  
  // Create default settings
  const defaultSettings = [
    { key: 'site_name', value: 'Achek News', type: 'text', description: 'Website name' },
    { key: 'site_url', value: 'https://acheknews.com', type: 'text', description: 'Website URL' },
    { key: 'adsense_publisher_id', value: '', type: 'text', description: 'Google AdSense Publisher ID' },
  ];
  
  for (const setting of defaultSettings) {
    await db
      .insert(siteSettings)
      .values(setting)
      .onConflictDoNothing();
  }
  
  console.log('✓ Default settings created');
  console.log('\n🎉 Seed completed successfully!');
  console.log('\n📝 Admin credentials:');
  console.log('  Username: calebosky');
  console.log('  Password: 112112');
  console.log('  Access admin at: /admin');
}

seed().catch(console.error).finally(() => process.exit(0));
