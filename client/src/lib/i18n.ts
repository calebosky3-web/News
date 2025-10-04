// Internationalization system for Achek News
// Supports English, Yoruba, Hausa, Igbo, and Igala languages

export interface Language {
  code: string;
  name: string;
  active: boolean;
  isDefault: boolean;
}

export const defaultLanguage: Language = {
  code: 'en',
  name: 'English',
  active: true,
  isDefault: true,
};

export const supportedLanguages: Language[] = [
  { code: 'en', name: 'English', active: true, isDefault: true },
  { code: 'yo', name: 'Yoruba', active: true, isDefault: false },
  { code: 'ha', name: 'Hausa', active: true, isDefault: false },
  { code: 'ig', name: 'Igbo', active: true, isDefault: false },
  { code: 'igala', name: 'Igala', active: true, isDefault: false },
];

// Translation keys type for type safety
export type TranslationKey = keyof typeof translations.en;

// Comprehensive translations for the platform
export const translations = {
  // English (default)
  en: {
    // Navigation
    'nav.featured': 'Featured',
    'nav.trending': 'Trending', 
    'nav.categories': 'Categories',
    'nav.biographies': 'Biographies',
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    
    // Authentication
    'auth.signin': 'Sign In',
    'auth.signup': 'Sign Up', 
    'auth.signout': 'Sign Out',
    'auth.welcome_back': 'Welcome Back',
    'auth.create_account': 'Create Account',
    'auth.forgot_password': 'Forgot Password?',
    'auth.remember_me': 'Remember me',
    'auth.google_signin': 'Continue with Google',
    'auth.email_required': 'Email is required',
    'auth.password_required': 'Password is required',
    'auth.signin_success': 'Successfully signed in',
    'auth.signin_failed': 'Sign in failed',
    'auth.signout_success': 'Successfully signed out',
    'auth.email_verification_required': 'Email verification required to post content and interact with posts',
    
    // Posts
    'post.write_post': 'Write Post',
    'post.submit_post': 'Submit Post',
    'post.title': 'Title',
    'post.content': 'Content', 
    'post.excerpt': 'Excerpt',
    'post.category': 'Category',
    'post.tags': 'Tags',
    'post.featured_image': 'Featured Image',
    'post.reading_time': 'min read',
    'post.views': 'views',
    'post.likes': 'likes',
    'post.comments': 'comments',
    'post.share': 'Share',
    'post.bookmark': 'Bookmark',
    'post.like': 'Like',
    'post.comment': 'Comment',
    'post.published': 'Published',
    'post.pending': 'Pending Review',
    'post.approved': 'Approved',
    'post.rejected': 'Rejected',
    'post.featured': 'Featured',
    'post.trending': 'Trending',
    'post.recent': 'Recent',
    'post.submit_for_review': 'Submit for Review',
    'post.payment_required': 'Payment Required',
    'post.free_post_available': 'Free Post Available',
    'post.additional_posts_cost': 'Additional posts cost ₦500 via Flutterwave',
    
    // Post Types
    'post_type.blog': 'Blog',
    'post_type.news': 'News',
    'post_type.biography': 'Biography', 
    'post_type.business': 'Business',
    
    // Comments
    'comment.add_comment': 'Add Comment',
    'comment.post_comment': 'Post Comment',
    'comment.signin_to_comment': 'Sign in to comment',
    'comment.no_comments': 'No comments yet',
    'comment.be_first': 'Be the first to share your thoughts!',
    'comment.reply': 'Reply',
    'comment.like': 'Like',
    
    // Categories
    'category.business': 'Business',
    'category.technology': 'Technology',
    'category.culture': 'Culture',
    'category.health': 'Health',
    'category.education': 'Education', 
    'category.sports': 'Sports',
    'category.entertainment': 'Entertainment',
    'category.politics': 'Politics',
    'category.lifestyle': 'Lifestyle',
    'category.science': 'Science',
    
    // Biographies
    'biography.name': 'Name',
    'biography.profession': 'Profession',
    'biography.age': 'Age',
    'biography.location': 'Location',
    'biography.net_worth': 'Net Worth',
    'biography.verified': 'Verified',
    'biography.view_biography': 'View Biography',
    'biography.social_links': 'Social Links',
    'biography.media_gallery': 'Media Gallery',
    'biography.faq': 'Frequently Asked Questions',
    
    // Search & Filters
    'search.placeholder': 'Search stories, biographies, topics...',
    'search.results': 'Search Results',
    'search.no_results': 'No results found',
    'search.try_different': 'Try different keywords',
    'filter.all': 'All',
    'filter.featured': 'Featured',
    'filter.trending': 'Trending',
    'filter.recent': 'Recent',
    'sort.newest': 'Newest',
    'sort.oldest': 'Oldest', 
    'sort.popular': 'Most Popular',
    'sort.trending': 'Trending',
    
    // User Interface
    'ui.loading': 'Loading...',
    'ui.error': 'Error',
    'ui.success': 'Success',
    'ui.save': 'Save',
    'ui.cancel': 'Cancel',
    'ui.delete': 'Delete',
    'ui.edit': 'Edit',
    'ui.view': 'View',
    'ui.close': 'Close',
    'ui.next': 'Next',
    'ui.previous': 'Previous',
    'ui.load_more': 'Load More',
    'ui.show_more': 'Show More',
    'ui.show_less': 'Show Less',
    'ui.back': 'Back',
    'ui.continue': 'Continue',
    'ui.submit': 'Submit',
    'ui.preview': 'Preview',
    
    // Footer
    'footer.about_us': 'About Us',
    'footer.contact': 'Contact', 
    'footer.privacy_policy': 'Privacy Policy',
    'footer.terms_of_service': 'Terms of Service',
    'footer.help_center': 'Help Center',
    'footer.newsletter_signup': 'Subscribe to our newsletter',
    'footer.newsletter_description': 'Stay updated with latest stories',
    'footer.subscribe': 'Subscribe',
    'footer.all_rights_reserved': 'All rights reserved',
    'footer.ssl_secured': 'Secured by SSL',
    'footer.ai_powered': 'AI-Powered',
    'footer.multi_language': 'Multi-Language',
    
    // Hero Section
    'hero.title': 'Discover Stories That Matter',
    'hero.description': 'Join thousands of readers exploring news, blogs, and biographies from voices around the world. Share your story with the community.',
    'hero.explore_stories': 'Explore Stories',
    'hero.learn_more': 'Learn More',
    'hero.stats.stories': 'Stories Published',
    'hero.stats.writers': 'Active Writers',
    'hero.stats.readers': 'Monthly Readers',
    'hero.ai_powered': 'AI-Powered Platform',
    'hero.ai_description': 'Smart content suggestions & moderation',
    
    // Call to Action
    'cta.title': 'Share Your Story with the World',
    'cta.description': 'Join thousands of writers sharing impactful stories. Get your first post free, reach global audiences, and make your voice heard.',
    'cta.start_writing': 'Start Writing Now',
    'cta.learn_pricing': 'Learn About Pricing',
    'cta.benefits': 'Free first post • AI-powered suggestions • Multi-language support',
    
    // Admin Dashboard
    'admin.dashboard': 'Admin Dashboard',
    'admin.posts': 'Posts',
    'admin.users': 'Users', 
    'admin.comments': 'Comments',
    'admin.analytics': 'Analytics',
    'admin.settings': 'Settings',
    'admin.total_posts': 'Total Posts',
    'admin.pending_posts': 'Pending Posts',
    'admin.active_users': 'Active Users',
    'admin.total_views': 'Total Views',
    'admin.approve': 'Approve',
    'admin.reject': 'Reject',
    'admin.feature': 'Feature',
    'admin.review': 'Review',
    
    // Errors
    'error.page_not_found': 'Page not found',
    'error.post_not_found': 'Post not found',
    'error.biography_not_found': 'Biography not found',
    'error.category_not_found': 'Category not found',
    'error.unauthorized': 'Unauthorized access',
    'error.server_error': 'Server error occurred',
    'error.network_error': 'Network connection error',
    'error.try_again': 'Please try again',
    
    // Time formats
    'time.now': 'now',
    'time.minutes_ago': 'minutes ago',
    'time.hours_ago': 'hours ago',
    'time.days_ago': 'days ago',
    'time.weeks_ago': 'weeks ago',
    'time.months_ago': 'months ago',
    'time.years_ago': 'years ago',
    
    // Accessibility
    'accessibility.toggle_theme': 'Toggle theme',
    'accessibility.toggle_menu': 'Toggle menu',
    'accessibility.increase_text': 'Increase text size',
    'accessibility.decrease_text': 'Decrease text size',
    'accessibility.skip_to_content': 'Skip to content',
    
    // Common phrases
    'common.welcome': 'Welcome',
    'common.hello': 'Hello',
    'common.goodbye': 'Goodbye',
    'common.thank_you': 'Thank you',
    'common.please': 'Please',
    'common.yes': 'Yes',
    'common.no': 'No',
    'common.maybe': 'Maybe',
    'common.ok': 'OK',
    'common.and': 'and',
    'common.or': 'or',
    'common.with': 'with',
    'common.by': 'by',
    'common.from': 'from',
    'common.to': 'to',
  },
  
  // Yoruba translations
  yo: {
    // Navigation
    'nav.featured': 'Ti a Yan',
    'nav.trending': 'Ti o Gbajumo',
    'nav.categories': 'Awon Ipo',
    'nav.biographies': 'Awon Itan Aye',
    'nav.home': 'Ile',
    'nav.about': 'Nipa Wa',
    'nav.contact': 'Olubasoro',
    
    // Authentication
    'auth.signin': 'Wole',
    'auth.signup': 'Forukosile',
    'auth.signout': 'Jade',
    'auth.welcome_back': 'Kaabo Pada',
    'auth.create_account': 'Da Account',
    'auth.forgot_password': 'Se O Gbagbe Password?',
    'auth.remember_me': 'Ranti mi',
    'auth.google_signin': 'Lo pelu Google',
    'auth.email_required': 'Email ni o nilo',
    'auth.password_required': 'Password ni o nilo',
    'auth.signin_success': 'O ti wole ni ifijišẹ',
    'auth.signin_failed': 'Wiwole ko ṣe',
    'auth.signout_success': 'O ti jade ni ifijišẹ',
    'auth.email_verification_required': 'O nilo ijeri email ki o to le fi ohun kikọ sile',
    
    // Posts
    'post.write_post': 'Ko Post',
    'post.submit_post': 'Fi Post Silẹ',
    'post.title': 'Akọle',
    'post.content': 'Akoonu',
    'post.excerpt': 'Apakan',
    'post.category': 'Ipo',
    'post.tags': 'Awon Tag',
    'post.featured_image': 'Aworan Akọkọ',
    'post.reading_time': 'iseju lati ka',
    'post.views': 'awon wiwo',
    'post.likes': 'awon ifẹ',
    'post.comments': 'awon ọrọ',
    'post.share': 'Pin',
    'post.bookmark': 'Samisi',
    'post.like': 'Fẹran',
    'post.comment': 'Sọrọ',
    'post.published': 'Ti a Tẹjade',
    'post.pending': 'Ti Nduro de Ayẹwo',
    'post.approved': 'Ti a Gba',
    'post.rejected': 'Ti a Kọ',
    'post.featured': 'Ti a Yan',
    'post.trending': 'Ti o Gbajumo',
    'post.recent': 'Tuntun',
    'post.submit_for_review': 'Fi Silẹ fun Ayẹwo',
    'post.payment_required': 'Isanwo ni o nilo',
    'post.free_post_available': 'Post Ọfẹ wa',
    'post.additional_posts_cost': 'Awon post miiran ni idiyele ₦500',
    
    // Post Types
    'post_type.blog': 'Blog',
    'post_type.news': 'Iroyin',
    'post_type.biography': 'Itan Aye',
    'post_type.business': 'Owo Oja',
    
    // Comments
    'comment.add_comment': 'Fi Ọrọ Kun',
    'comment.post_comment': 'Fi Ọrọ Silẹ',
    'comment.signin_to_comment': 'Wole lati sọrọ',
    'comment.no_comments': 'Ko si ọrọ kankan',
    'comment.be_first': 'Jẹ ẹni akọkọ lati pin ero rẹ!',
    'comment.reply': 'Dahun',
    'comment.like': 'Fẹran',
    
    // Categories
    'category.business': 'Owo Oja',
    'category.technology': 'Imọ-ẹrọ',
    'category.culture': 'Asa',
    'category.health': 'Ilera',
    'category.education': 'Ẹkọ',
    'category.sports': 'Eere Idaraya',
    'category.entertainment': 'Ere Idaraya',
    'category.politics': 'Iṣelu',
    'category.lifestyle': 'Igbesi Aye',
    'category.science': 'Imọ-jinlẹ',
    
    // Biographies
    'biography.name': 'Orukọ',
    'biography.profession': 'Iṣẹ',
    'biography.age': 'Ojo Ori',
    'biography.location': 'Ipo',
    'biography.net_worth': 'Iye Owo',
    'biography.verified': 'Ti a Rijẹ',
    'biography.view_biography': 'Wo Itan Aye',
    'biography.social_links': 'Awon Asopọ Awujo',
    'biography.media_gallery': 'Ile Iṣafihan Aworan',
    'biography.faq': 'Awon Ibeere ti a Beere Nigbagbogbo',
    
    // Search & Filters
    'search.placeholder': 'Wa awon itan, itan aye, akọle...',
    'search.results': 'Awon Esi Wiwa',
    'search.no_results': 'Ko si esi',
    'search.try_different': 'Gbiyanju awon kọkọrọ miiran',
    'filter.all': 'Gbogbo',
    'filter.featured': 'Ti a Yan',
    'filter.trending': 'Ti o Gbajumo',
    'filter.recent': 'Tuntun',
    'sort.newest': 'Ti o Tuntun Julọ',
    'sort.oldest': 'Ti o Dagba Julọ',
    'sort.popular': 'Ti o Gbajumo Julọ',
    'sort.trending': 'Ti o Gbajumo',
    
    // User Interface
    'ui.loading': 'N gbe...',
    'ui.error': 'Aṣiṣe',
    'ui.success': 'Aṣeyọri',
    'ui.save': 'Fi Pamọ',
    'ui.cancel': 'Fagile',
    'ui.delete': 'Pa rẹ',
    'ui.edit': 'Ṣatunkọ',
    'ui.view': 'Wo',
    'ui.close': 'Pa',
    'ui.next': 'Itẹle',
    'ui.previous': 'Iṣaaju',
    'ui.load_more': 'Gbe Diẹ Sii',
    'ui.show_more': 'Fi Diẹ Sii Han',
    'ui.show_less': 'Fi Kere Han',
    'ui.back': 'Pada',
    'ui.continue': 'Tẹsiwaju',
    'ui.submit': 'Fi Silẹ',
    'ui.preview': 'Ayẹwo',
    
    // Footer
    'footer.about_us': 'Nipa Wa',
    'footer.contact': 'Olubasoro',
    'footer.privacy_policy': 'Ofin Aṣiri',
    'footer.terms_of_service': 'Awon Majemu Iṣẹ',
    'footer.help_center': 'Ile-iṣẹ Iranlọwọ',
    'footer.newsletter_signup': 'Forukosile si awon iroyin wa',
    'footer.newsletter_description': 'Gba awon iroyin tuntun',
    'footer.subscribe': 'Forukosile',
    'footer.all_rights_reserved': 'Gbogbo awon ẹtọ ni a fi pamọ',
    'footer.ssl_secured': 'SSL ni o daabobo rẹ',
    'footer.ai_powered': 'AI ni o ṣiṣẹ',
    'footer.multi_language': 'Orisirisi Ede',
    
    // Hero Section
    'hero.title': 'Ṣawari Awon Itan ti o Ṣe Pataki',
    'hero.description': 'Darapọ mọ awon ọgọgọrun onkawi ti o n ṣawari awon iroyin, awon blog, ati awon itan aye lati awon ohun ti o wa ni agbaye. Pin itan rẹ pẹlu awọn ara agbegbe.',
    'hero.explore_stories': 'Ṣawari Awon Itan',
    'hero.learn_more': 'Kọ Diẹ Sii',
    'hero.stats.stories': 'Awon Itan Ti a Tẹjade',
    'hero.stats.writers': 'Awon Onkọwe Ti o Ṣiṣẹ',
    'hero.stats.readers': 'Awon Onkawe Oṣu',
    'hero.ai_powered': 'Ẹrọ AI ti o Ṣiṣẹ',
    'hero.ai_description': 'Imọran akoonu ọlọgbọn & iṣakoso',
    
    // Call to Action
    'cta.title': 'Pin Itan Rẹ pẹlu Agbaye',
    'cta.description': 'Darapọ mọ awon ẹgbẹẹgbẹrun onkọwe ti o n pin awon itan pataki. Gba post akọkọ rẹ lọfẹ, de ọdọ awọn onkawe agbaye, ki o si jẹ ki ohun rẹ gbọ.',
    'cta.start_writing': 'Bẹrẹ Kikọ Ni bayi',
    'cta.learn_pricing': 'Kọ Nipa Idiyele',
    'cta.benefits': 'Post akọkọ lọfẹ • Imọran AI • Atilẹyin ede pupọ',
    
    // Admin Dashboard
    'admin.dashboard': 'Pẹpẹ Iṣakoso Admin',
    'admin.posts': 'Awon Post',
    'admin.users': 'Awon Olumulo',
    'admin.comments': 'Awon Ọrọ',
    'admin.analytics': 'Itupalẹ',
    'admin.settings': 'Awon Eto',
    'admin.total_posts': 'Lapapọ Awon Post',
    'admin.pending_posts': 'Awon Post Ti Nduro',
    'admin.active_users': 'Awon Olumulo Ti o Ṣiṣẹ',
    'admin.total_views': 'Lapapọ Awon Wiwo',
    'admin.approve': 'Gba',
    'admin.reject': 'Kọ',
    'admin.feature': 'Yan',
    'admin.review': 'Ayẹwo',
    
    // Errors
    'error.page_not_found': 'Ko ri oju-iwe',
    'error.post_not_found': 'Ko ri post',
    'error.biography_not_found': 'Ko ri itan aye',
    'error.category_not_found': 'Ko ri ipo',
    'error.unauthorized': 'Iwọle ti a kọ',
    'error.server_error': 'Aṣiṣe ẹrọ server',
    'error.network_error': 'Aṣiṣe asopọ network',
    'error.try_again': 'Jọwọ gbiyanju lẹẹkansi',
    
    // Time formats
    'time.now': 'ni bayi',
    'time.minutes_ago': 'iseju sẹyin',
    'time.hours_ago': 'wakati sẹyin',
    'time.days_ago': 'ọjọ sẹyin',
    'time.weeks_ago': 'ọsẹ sẹyin',
    'time.months_ago': 'oṣu sẹyin',
    'time.years_ago': 'ọdun sẹyin',
    
    // Accessibility
    'accessibility.toggle_theme': 'Yipada koko-ọrọ',
    'accessibility.toggle_menu': 'Yipada akojọ aṣayan',
    'accessibility.increase_text': 'Mu iwọn ọrọ pọ si',
    'accessibility.decrease_text': 'Din iwọn ọrọ ku',
    'accessibility.skip_to_content': 'Fo si akoonu',
    
    // Common phrases
    'common.welcome': 'Kaabo',
    'common.hello': 'Bawo',
    'common.goodbye': 'O dabo',
    'common.thank_you': 'E ṣe',
    'common.please': 'Jọwọ',
    'common.yes': 'Bẹẹni',
    'common.no': 'Rara',
    'common.maybe': 'Boya',
    'common.ok': 'O dara',
    'common.and': 'ati',
    'common.or': 'tabi',
    'common.with': 'pẹlu',
    'common.by': 'nipasẹ',
    'common.from': 'lati',
    'common.to': 'si',
  },
  
  // Hausa translations
  ha: {
    // Navigation
    'nav.featured': 'Zaɓaɓɓu',
    'nav.trending': 'Masu Yawa',
    'nav.categories': 'Nau\'i-nau\'i',
    'nav.biographies': 'Tarihin Rayuwa',
    'nav.home': 'Gida',
    'nav.about': 'Game da Mu',
    'nav.contact': 'Tuntuɓe Mu',
    
    // Authentication
    'auth.signin': 'Shiga',
    'auth.signup': 'Yi Rajista',
    'auth.signout': 'Fita',
    'auth.welcome_back': 'Barka da Dawo',
    'auth.create_account': 'Buɗe Asusun',
    'auth.forgot_password': 'Ka Manta da Kalmar Sirri?',
    'auth.remember_me': 'Ka tuna da ni',
    'auth.google_signin': 'Ci gaba da Google',
    'auth.email_required': 'Ana buƙatar imel',
    'auth.password_required': 'Ana buƙatar kalmar sirri',
    'auth.signin_success': 'An yi nasarar shiga',
    'auth.signin_failed': 'Shigar bai yi ba',
    'auth.signout_success': 'An yi nasarar fita',
    'auth.email_verification_required': 'Ana bukatar tabbatar da imel don buga abun ciki',
    
    // Posts
    'post.write_post': 'Rubuta Post',
    'post.submit_post': 'Tura Post',
    'post.title': 'Taken',
    'post.content': 'Abun ciki',
    'post.excerpt': 'Taƙaitaccen Bayani',
    'post.category': 'Nau\'i',
    'post.tags': 'Tambari',
    'post.featured_image': 'Hoton Farko',
    'post.reading_time': 'minti na karatu',
    'post.views': 'duba',
    'post.likes': 'so',
    'post.comments': 'sharhi',
    'post.share': 'Raba',
    'post.bookmark': 'Alamar Shafi',
    'post.like': 'So',
    'post.comment': 'Sharhi',
    'post.published': 'An Buga',
    'post.pending': 'Yana Jiran Bincike',
    'post.approved': 'An Yarda',
    'post.rejected': 'An ki',
    'post.featured': 'Zaɓaɓɓu',
    'post.trending': 'Masu Yawa',
    'post.recent': 'Na Baya-bayan nan',
    'post.submit_for_review': 'Tura don Bincike',
    'post.payment_required': 'Ana Bukatar Biya',
    'post.free_post_available': 'Akwai Post na Kyauta',
    'post.additional_posts_cost': 'Sauran posts suna buƙatar biyan ₦500',
    
    // Post Types
    'post_type.blog': 'Blog',
    'post_type.news': 'Labarai',
    'post_type.biography': 'Tarihin Rayuwa',
    'post_type.business': 'Kasuwanci',
    
    // Comments
    'comment.add_comment': 'Ƙara Sharhi',
    'comment.post_comment': 'Buga Sharhi',
    'comment.signin_to_comment': 'Shiga don yin sharhi',
    'comment.no_comments': 'Babu sharhi',
    'comment.be_first': 'Ka zama na farko da zai raba tunaninsa!',
    'comment.reply': 'Amsa',
    'comment.like': 'So',
    
    // Categories
    'category.business': 'Kasuwanci',
    'category.technology': 'Fasaha',
    'category.culture': 'Al\'ada',
    'category.health': 'Lafiya',
    'category.education': 'Ilimi',
    'category.sports': 'Wasanni',
    'category.entertainment': 'Nishaɗi',
    'category.politics': 'Siyasa',
    'category.lifestyle': 'Salon Rayuwa',
    'category.science': 'Kimiyya',
    
    // Biographies
    'biography.name': 'Suna',
    'biography.profession': 'Sana\'a',
    'biography.age': 'Shekaru',
    'biography.location': 'Wuri',
    'biography.net_worth': 'Kudin da yake da shi',
    'biography.verified': 'An Tabbatar',
    'biography.view_biography': 'Kalli Tarihin Rayuwa',
    'biography.social_links': 'Hanyoyin Sadarwa',
    'biography.media_gallery': 'Hotunan da Bidiyo',
    'biography.faq': 'Tambayoyin da Ake Yawan Yi',
    
    // Search & Filters
    'search.placeholder': 'Nemi labarai, tarihin rayuwa, batutuwa...',
    'search.results': 'Sakamakon Bincike',
    'search.no_results': 'Ba a samu sakamako',
    'search.try_different': 'Gwada wasu kalmomi',
    'filter.all': 'Duka',
    'filter.featured': 'Zaɓaɓɓu',
    'filter.trending': 'Masu Yawa',
    'filter.recent': 'Na Baya-bayan nan',
    'sort.newest': 'Mafi Sabon',
    'sort.oldest': 'Mafi Tsufa',
    'sort.popular': 'Mafi Shahara',
    'sort.trending': 'Masu Yawa',
    
    // User Interface
    'ui.loading': 'Yana Lodawa...',
    'ui.error': 'Kuskure',
    'ui.success': 'Nasara',
    'ui.save': 'Ajiye',
    'ui.cancel': 'Soke',
    'ui.delete': 'Share',
    'ui.edit': 'Gyara',
    'ui.view': 'Duba',
    'ui.close': 'Rufe',
    'ui.next': 'Gaba',
    'ui.previous': 'Baya',
    'ui.load_more': 'Ƙara Ɗaukar',
    'ui.show_more': 'Nuna Ƙari',
    'ui.show_less': 'Nuna Kaɗan',
    'ui.back': 'Koma Baya',
    'ui.continue': 'Ci Gaba',
    'ui.submit': 'Tura',
    'ui.preview': 'Duba Kafin Bugawa',
    
    // Footer
    'footer.about_us': 'Game da Mu',
    'footer.contact': 'Tuntuɓe Mu',
    'footer.privacy_policy': 'Dokar Sirri',
    'footer.terms_of_service': 'Sharuɗɗan Hidima',
    'footer.help_center': 'Cibiyar Taimako',
    'footer.newsletter_signup': 'Yi rajista don samun labaranmu',
    'footer.newsletter_description': 'Sami sabbin labarai',
    'footer.subscribe': 'Yi Rajista',
    'footer.all_rights_reserved': 'Duk haƙƙoƙi an kebe su',
    'footer.ssl_secured': 'SSL ta kare',
    'footer.ai_powered': 'AI ke Sarrafa',
    'footer.multi_language': 'Harsuna da Yawa',
    
    // Hero Section
    'hero.title': 'Gano Labarai Masu Muhimmanci',
    'hero.description': 'Shiga cikin dubban masu karatu da ke gano labarai, blogs, da tarihin rayuwa daga murya na duniya. Raba labarin ku da al\'umma.',
    'hero.explore_stories': 'Binciki Labarai',
    'hero.learn_more': 'Koyi Ƙari',
    'hero.stats.stories': 'Labarai da aka Buga',
    'hero.stats.writers': 'Marubuta Masu Aiki',
    'hero.stats.readers': 'Masu Karatu na Wata-wata',
    'hero.ai_powered': 'Dandali na AI',
    'hero.ai_description': 'Shawarwari na abun ciki da kulawa',
    
    // Call to Action
    'cta.title': 'Raba Labarin ku da Duniya',
    'cta.description': 'Shiga dubban marubuta da ke raba labarai masu muhimmanci. Sami post na farko kyauta, kai ga masu karatu na duniya, kuma bar muryar ku ta ji.',
    'cta.start_writing': 'Fara Rubutu Yanzu',
    'cta.learn_pricing': 'Koyi Game da Farashi',
    'cta.benefits': 'Post na farko kyauta • Shawarwari na AI • Goyan bayan harsuna da yawa',
    
    // Admin Dashboard
    'admin.dashboard': 'Dashboard na Admin',
    'admin.posts': 'Posts',
    'admin.users': 'Masu Amfani',
    'admin.comments': 'Sharhi',
    'admin.analytics': 'Bincike',
    'admin.settings': 'Saitunan',
    'admin.total_posts': 'Jimlar Posts',
    'admin.pending_posts': 'Posts Masu Jiran',
    'admin.active_users': 'Masu Amfani Masu Aiki',
    'admin.total_views': 'Jimlar Kallo',
    'admin.approve': 'Yarda',
    'admin.reject': 'Ƙi',
    'admin.feature': 'Zaɓa',
    'admin.review': 'Bincika',
    
    // Errors
    'error.page_not_found': 'Ba a sami shafi ba',
    'error.post_not_found': 'Ba a sami post ba',
    'error.biography_not_found': 'Ba a sami tarihin rayuwa ba',
    'error.category_not_found': 'Ba a sami nau\'i ba',
    'error.unauthorized': 'Ba a ba da izini ba',
    'error.server_error': 'Kuskuren sabar',
    'error.network_error': 'Kuskuren hanyar sadarwa',
    'error.try_again': 'Don Allah a sake gwadawa',
    
    // Time formats
    'time.now': 'yanzu',
    'time.minutes_ago': 'mintuna da suka wuce',
    'time.hours_ago': 'sa\'o\'i da suka wuce',
    'time.days_ago': 'kwanaki da suka wuce',
    'time.weeks_ago': 'makonni da suka wuce',
    'time.months_ago': 'watanni da suka wuce',
    'time.years_ago': 'shekaru da suka wuce',
    
    // Accessibility
    'accessibility.toggle_theme': 'Canza jigo',
    'accessibility.toggle_menu': 'Buɗe menu',
    'accessibility.increase_text': 'Ƙara girman rubutu',
    'accessibility.decrease_text': 'Rage girman rubutu',
    'accessibility.skip_to_content': 'Tsallake zuwa abun ciki',
    
    // Common phrases
    'common.welcome': 'Maraba',
    'common.hello': 'Sannu',
    'common.goodbye': 'Sai an jima',
    'common.thank_you': 'Na gode',
    'common.please': 'Don Allah',
    'common.yes': 'I',
    'common.no': 'A\'a',
    'common.maybe': 'Wataƙila',
    'common.ok': 'To',
    'common.and': 'da',
    'common.or': 'ko',
    'common.with': 'da',
    'common.by': 'ta',
    'common.from': 'daga',
    'common.to': 'zuwa',
  },
  
  // Igbo translations
  ig: {
    // Navigation
    'nav.featured': 'Ndị a Họọrọ',
    'nav.trending': 'Ndị na-ewu ewu',
    'nav.categories': 'Ọdịmma dị iche iche',
    'nav.biographies': 'Akụkọ Ndụ',
    'nav.home': 'Ụlọ',
    'nav.about': 'Banyere Anyị',
    'nav.contact': 'Kpọtụrụ Anyị',
    
    // Authentication
    'auth.signin': 'Banye',
    'auth.signup': 'Debe Aha',
    'auth.signout': 'Pụọ',
    'auth.welcome_back': 'Nnọọ',
    'auth.create_account': 'Mepụta Akaụntụ',
    'auth.forgot_password': 'Ị chefuru okwu nzuzo?',
    'auth.remember_me': 'Cheta m',
    'auth.google_signin': 'Jiri Google',
    'auth.email_required': 'E-mail dị mkpa',
    'auth.password_required': 'Okwu nzuzo dị mkpa',
    'auth.signin_success': 'Ịbanye gara nke ọma',
    'auth.signin_failed': 'Ịbanye akwụghị',
    'auth.signout_success': 'Ịpụ gara nke ọma',
    'auth.email_verification_required': 'E-mail kwesịrị ka ekwenye tupu ịpụta ọdịnaya',
    
    // Posts
    'post.write_post': 'Dee Post',
    'post.submit_post': 'Zipu Post',
    'post.title': 'Isiokwu',
    'post.content': 'Ọdịnaya',
    'post.excerpt': 'Mkpịrịsị',
    'post.category': 'Ọdịmma',
    'post.tags': 'Tags',
    'post.featured_image': 'Foto Mbụ',
    'post.reading_time': 'nkeji ịgụ',
    'post.views': 'nlele',
    'post.likes': 'mmasị',
    'post.comments': 'nkọwa',
    'post.share': 'Kekọrịta',
    'post.bookmark': 'Bookmark',
    'post.like': 'Masị',
    'post.comment': 'Kwuo',
    'post.published': 'E bipụtara',
    'post.pending': 'Na-eche nyocha',
    'post.approved': 'A nabatara',
    'post.rejected': 'A jụrụ',
    'post.featured': 'Ndị a Họọrọ',
    'post.trending': 'Na-ewu ewu',
    'post.recent': 'Ndị ọhụrụ',
    'post.submit_for_review': 'Ziga maka nyocha',
    'post.payment_required': 'Ịkwụ ụgwọ dị mkpa',
    'post.free_post_available': 'Post efu dị',
    'post.additional_posts_cost': 'Posts ndị ọzọ na-achọ ịkwụ ₦500',
    
    // Post Types
    'post_type.blog': 'Blog',
    'post_type.news': 'Akụkọ',
    'post_type.biography': 'Akụkọ Ndụ',
    'post_type.business': 'Azụmahịa',
    
    // Comments
    'comment.add_comment': 'Tinye Nkọwa',
    'comment.post_comment': 'Zipu Nkọwa',
    'comment.signin_to_comment': 'Banye iji kwuo',
    'comment.no_comments': 'Enweghị nkọwa',
    'comment.be_first': 'Bụrụ onye mbụ ga-ekekọrịta echiche gị!',
    'comment.reply': 'Zaghachi',
    'comment.like': 'Masị',
    
    // Categories
    'category.business': 'Azụmahịa',
    'category.technology': 'Teknụzụ',
    'category.culture': 'Omenala',
    'category.health': 'Ahụ ike',
    'category.education': 'Agụmakwụkwọ',
    'category.sports': 'Egwuregwu',
    'category.entertainment': 'Ntụrụndụ',
    'category.politics': 'Ndọrọ ndọrọ ọchịchị',
    'category.lifestyle': 'Ụdị ndụ',
    'category.science': 'Sayensị',
    
    // Biographies
    'biography.name': 'Aha',
    'biography.profession': 'Ọrụ',
    'biography.age': 'Afọ',
    'biography.location': 'Ebe',
    'biography.net_worth': 'Ego nwere',
    'biography.verified': 'E kwenyere',
    'biography.view_biography': 'Lee Akụkọ Ndụ',
    'biography.social_links': 'Njikọ Mmekọrịta',
    'biography.media_gallery': 'Gallery Foto na Video',
    'biography.faq': 'Ajụjụ a na-ajụkarị',
    
    // Search & Filters
    'search.placeholder': 'Chọọ akụkọ, akụkọ ndụ, isiokwu...',
    'search.results': 'Nsonaazụ Ọchụchọ',
    'search.no_results': 'Enweghị nsonaazụ',
    'search.try_different': 'Nwaa okwu ndị ọzọ',
    'filter.all': 'Niile',
    'filter.featured': 'Ndị a Họọrọ',
    'filter.trending': 'Na-ewu ewu',
    'filter.recent': 'Ndị ọhụrụ',
    'sort.newest': 'Kacha ọhụrụ',
    'sort.oldest': 'Kacha ochie',
    'sort.popular': 'Kacha ama ama',
    'sort.trending': 'Na-ewu ewu',
    
    // User Interface
    'ui.loading': 'Na-ebu...',
    'ui.error': 'Mmejọ',
    'ui.success': 'Ihe ịga nke ọma',
    'ui.save': 'Chekwaa',
    'ui.cancel': 'Kagbuo',
    'ui.delete': 'Hichaa',
    'ui.edit': 'Dezie',
    'ui.view': 'Lee',
    'ui.close': 'Mechie',
    'ui.next': 'Osote',
    'ui.previous': 'Nke gara aga',
    'ui.load_more': 'Buo Karịa',
    'ui.show_more': 'Gosi Karịa',
    'ui.show_less': 'Gosi Nta',
    'ui.back': 'Laghachi Azụ',
    'ui.continue': 'Gaa N\'ihu',
    'ui.submit': 'Ziga',
    'ui.preview': 'Leleba',
    
    // Footer
    'footer.about_us': 'Banyere Anyị',
    'footer.contact': 'Kpọtụrụ Anyị',
    'footer.privacy_policy': 'Iwu Nzuzo',
    'footer.terms_of_service': 'Usoro Ọrụ',
    'footer.help_center': 'Ebe Enyemaka',
    'footer.newsletter_signup': 'Debanyere aha maka akwụkwọ akụkọ anyị',
    'footer.newsletter_description': 'Nweta akụkọ ọhụrụ',
    'footer.subscribe': 'Debanyere Aha',
    'footer.all_rights_reserved': 'Ikike niile echekwabara',
    'footer.ssl_secured': 'SSL na-echebe',
    'footer.ai_powered': 'AI na-arụ ọrụ',
    'footer.multi_language': 'Asụsụ Dị Iche Iche',
    
    // Hero Section
    'hero.title': 'Chọpụta Akụkọ Ndị Dị Mkpa',
    'hero.description': 'Sonye na ọtụtụ puku ndị na-agụ akwụkwọ na-achọpụta akụkọ, blogs, na akụkọ ndụ sitere na olu dị n\'ụwa. Kekọrịta akụkọ gị na obodo.',
    'hero.explore_stories': 'Nyochaa Akụkọ',
    'hero.learn_more': 'Mụtakwu',
    'hero.stats.stories': 'Akụkọ E bipụtara',
    'hero.stats.writers': 'Ndị Ode Na-arụ Ọrụ',
    'hero.stats.readers': 'Ndị Na-agụ Akwụkwọ Kwa Ọnwa',
    'hero.ai_powered': 'Ikpo Okwu AI',
    'hero.ai_description': 'Ndụmọdụ ọdịnaya na nlekọta',
    
    // Call to Action
    'cta.title': 'Kekọrịta Akụkọ Gị na Ụwa',
    'cta.description': 'Sonye na ọtụtụ puku ndị ode na-ekekọrịta akụkọ dị mkpa. Nweta post mbụ gị n\'efu, ruo ndị na-agụ akwụkwọ ụwa, ma mee ka olu gị nụ.',
    'cta.start_writing': 'Malite Ide Ugbu a',
    'cta.learn_pricing': 'Mụta Banyere Ọnụahịa',
    'cta.benefits': 'Post mbụ n\'efu • Ndụmọdụ AI • Nkwado asụsụ dị iche iche',
    
    // Admin Dashboard
    'admin.dashboard': 'Dashboard Admin',
    'admin.posts': 'Posts',
    'admin.users': 'Ndị Ọrụ',
    'admin.comments': 'Nkọwa',
    'admin.analytics': 'Nyocha',
    'admin.settings': 'Ntọala',
    'admin.total_posts': 'Ngụkọta Posts',
    'admin.pending_posts': 'Posts Na-eche',
    'admin.active_users': 'Ndị Ọrụ Na-arụ Ọrụ',
    'admin.total_views': 'Ngụkọta Nlele',
    'admin.approve': 'Nabata',
    'admin.reject': 'Jụ',
    'admin.feature': 'Họrọ',
    'admin.review': 'Nyochaa',
    
    // Errors
    'error.page_not_found': 'Ahụghị ibe',
    'error.post_not_found': 'Ahụghị post',
    'error.biography_not_found': 'Ahụghị akụkọ ndụ',
    'error.category_not_found': 'Ahụghị ọdịmma',
    'error.unauthorized': 'Enweghị ikike',
    'error.server_error': 'Mmejọ server mere',
    'error.network_error': 'Mmejọ njikọ',
    'error.try_again': 'Biko nwaa ọzọ',
    
    // Time formats
    'time.now': 'ugbu a',
    'time.minutes_ago': 'nkeji gara aga',
    'time.hours_ago': 'awa gara aga',
    'time.days_ago': 'ụbọchị gara aga',
    'time.weeks_ago': 'izu gara aga',
    'time.months_ago': 'ọnwa gara aga',
    'time.years_ago': 'afọ gara aga',
    
    // Accessibility
    'accessibility.toggle_theme': 'Gbanwee isiokwu',
    'accessibility.toggle_menu': 'Gbanwee menu',
    'accessibility.increase_text': 'Mee ka ederede buo',
    'accessibility.decrease_text': 'Mee ka ederede belata',
    'accessibility.skip_to_content': 'Mafe na ọdịnaya',
    
    // Common phrases
    'common.welcome': 'Nnọọ',
    'common.hello': 'Ndewo',
    'common.goodbye': 'Ka ọ dị',
    'common.thank_you': 'Daalụ',
    'common.please': 'Biko',
    'common.yes': 'Ee',
    'common.no': 'Mba',
    'common.maybe': 'Ikekwe',
    'common.ok': 'Ọ dị mma',
    'common.and': 'na',
    'common.or': 'ma ọ bụ',
    'common.with': 'na',
    'common.by': 'site na',
    'common.from': 'si',
    'common.to': 'gaa',
  },
  
  // Igala translations
  igala: {
    // Navigation
    'nav.featured': 'Ámá yù kọ́lù',
    'nav.trending': 'Ámá má kpu',
    'nav.categories': 'Àlù màkùlù',
    'nav.biographies': 'Ítànù àyé',
    'nav.home': 'Úlè',
    'nav.about': 'Nípá àwa',
    'nav.contact': 'Kàn àwa',
    
    // Authentication
    'auth.signin': 'Wolé',
    'auth.signup': 'Kọ orúkọ',
    'auth.signout': 'Jádè',
    'auth.welcome_back': 'Káàbọ́',
    'auth.create_account': 'Ṣá àkáùntì',
    'auth.forgot_password': 'Ṣé ọ gbàgbé àkọlù?',
    'auth.remember_me': 'Ràntí mi',
    'auth.google_signin': 'Lò pẹ̀lú Google',
    'auth.email_required': 'E-mail pátákì',
    'auth.password_required': 'Àkọlù pátákì',
    'auth.signin_success': 'Wíwọlé ṣáríṣe',
    'auth.signin_failed': 'Wíwọlé kò ṣe',
    'auth.signout_success': 'Jíjádè ṣáríṣe',
    'auth.email_verification_required': 'E-mail gbọdọ̀ ṣe àjẹ́rì kí ó tó lè fi àkọlé silẹ̀',
    
    // Posts
    'post.write_post': 'Kọ àkọlé',
    'post.submit_post': 'Fi àkọlé lé',
    'post.title': 'Àkólé',
    'post.content': 'Àkòónú',
    'post.excerpt': 'Àpákan',
    'post.category': 'Àlù',
    'post.tags': 'Àmì',
    'post.featured_image': 'Àwòrán àkọ́kọ́',
    'post.reading_time': 'àkókò kíkà',
    'post.views': 'wíwo',
    'post.likes': 'fẹ́rọ',
    'post.comments': 'àkọlé',
    'post.share': 'Pín',
    'post.bookmark': 'Àmì ìwé',
    'post.like': 'Fẹ́rọ',
    'post.comment': 'Sọ̀rọ̀',
    'post.published': 'Tí à tẹ̀jáde',
    'post.pending': 'Tí ó dúró de àyẹ̀wò',
    'post.approved': 'Tí à gbà',
    'post.rejected': 'Tí à kọ̀',
    'post.featured': 'Ámá yù kọ́lù',
    'post.trending': 'Má kpu',
    'post.recent': 'Tuntun',
    'post.submit_for_review': 'Fi lé fún àyẹ̀wò',
    'post.payment_required': 'Ìsọwọ́ pátákì',
    'post.free_post_available': 'Àkọlé ọ̀fẹ́ wà',
    'post.additional_posts_cost': 'Àwọn àkọlé mìíràn má gbéjè ₦500',
    
    // Post Types
    'post_type.blog': 'Blog',
    'post_type.news': 'Ìròyìn',
    'post_type.biography': 'Ítànù àyé',
    'post_type.business': 'Òwò',
    
    // Comments
    'comment.add_comment': 'Fi àkọlé sí',
    'comment.post_comment': 'Fi àkọlé lé',
    'comment.signin_to_comment': 'Wolé láti sọ̀rọ̀',
    'comment.no_comments': 'Kò sí àkọlé',
    'comment.be_first': 'Jẹ́ àkọ́kọ́ láti pín èrò rẹ!',
    'comment.reply': 'Dáhùn',
    'comment.like': 'Fẹ́rọ',
    
    // Categories
    'category.business': 'Òwò',
    'category.technology': 'Ìmọ̀-ẹ̀rọ',
    'category.culture': 'Àṣà',
    'category.health': 'Ìlera',
    'category.education': 'Ẹ̀kọ́',
    'category.sports': 'Eré ìdarayá',
    'category.entertainment': 'Eré ìgbádùn',
    'category.politics': 'Ìṣèlú',
    'category.lifestyle': 'Ìgbé ayé',
    'category.science': 'Ìmọ̀-jìnlẹ̀',
    
    // Biographies
    'biography.name': 'Orúkọ',
    'biography.profession': 'Iṣẹ́',
    'biography.age': 'Ọjọ́ orí',
    'biography.location': 'Ibì',
    'biography.net_worth': 'Owó tí ó ní',
    'biography.verified': 'Tí à rídìí',
    'biography.view_biography': 'Wo ítànù àyé',
    'biography.social_links': 'Àwọn ọ̀nà àjọṣepọ̀',
    'biography.media_gallery': 'Ibì àwòrán àti fídíò',
    'biography.faq': 'Àwọn ìbéèrè tí à má ń béèrè',
    
    // Search & Filters
    'search.placeholder': 'Wá àwọn ìtàn, ítànù àyé, àkóólé...',
    'search.results': 'Àwọn èsì ìwá',
    'search.no_results': 'Kò sí èsì',
    'search.try_different': 'Gbìyànjú àwọn ọ̀rọ̀ mìíràn',
    'filter.all': 'Gbogbo',
    'filter.featured': 'Ámá yù kọ́lù',
    'filter.trending': 'Má kpu',
    'filter.recent': 'Tuntun',
    'sort.newest': 'Tuntun jù lọ',
    'sort.oldest': 'Àtijọ́ jù lọ',
    'sort.popular': 'Gbàjúmọ̀ jù lọ',
    'sort.trending': 'Má kpu',
    
    // User Interface
    'ui.loading': 'Ń gbé...',
    'ui.error': 'Àṣìṣe',
    'ui.success': 'Àṣeyọrí',
    'ui.save': 'Fi pamọ́',
    'ui.cancel': 'Fagile',
    'ui.delete': 'Pa á',
    'ui.edit': 'Tún kọ',
    'ui.view': 'Wò',
    'ui.close': 'Pa',
    'ui.next': 'Ìtẹ̀lé',
    'ui.previous': 'Ìṣáájú',
    'ui.load_more': 'Gbé díẹ̀ẹ́ síi',
    'ui.show_more': 'Fi díẹ̀ẹ́ síi hàn',
    'ui.show_less': 'Fi kékeré hàn',
    'ui.back': 'Padà',
    'ui.continue': 'Tẹ̀síwájú',
    'ui.submit': 'Fi lé',
    'ui.preview': 'Àyẹ̀wò',
    
    // Footer
    'footer.about_us': 'Nípá wa',
    'footer.contact': 'Kàn wa',
    'footer.privacy_policy': 'Òfin àṣírí',
    'footer.terms_of_service': 'Àwọn májeemú iṣẹ́',
    'footer.help_center': 'Ilé-iṣẹ́ ìrànlọ́wọ́',
    'footer.newsletter_signup': 'Forúkọsílẹ̀ sí àwọn ìròyìn wa',
    'footer.newsletter_description': 'Gba àwọn ìròyìn tuntun',
    'footer.subscribe': 'Forúkọsílẹ̀',
    'footer.all_rights_reserved': 'Gbogbo àwọn ẹ̀tọ́ ni à fi pamọ́',
    'footer.ssl_secured': 'SSL ni ó ń dáàbò bò ọ́',
    'footer.ai_powered': 'AI ni ó ń ṣiṣẹ́',
    'footer.multi_language': 'Oríṣiríṣi èdè',
    
    // Hero Section
    'hero.title': 'Ṣàwárí Àwọn Ìtàn Tí Ó Ṣe Pàtàkì',
    'hero.description': 'Darapọ̀ mọ́ àwọn ẹgbẹẹgbẹ̀rún onkàwé tí ó ń ṣàwárí àwọn ìròyìn, àwọn blog, àti àwọn ìtàn ayé láti àwọn ohùn tí ó wà ní àgbáyé. Pín ìtàn rẹ pẹ̀lú àwújọ.',
    'hero.explore_stories': 'Ṣàwárí Àwọn Ìtàn',
    'hero.learn_more': 'Kọ́ Díẹ̀ síi',
    'hero.stats.stories': 'Àwọn Ìtàn Tí À Tẹ̀jáde',
    'hero.stats.writers': 'Àwọn Onkọ̀wé Tí Ó Ń Ṣiṣẹ́',
    'hero.stats.readers': 'Àwọn Onkàwé Oṣù',
    'hero.ai_powered': 'Ẹ̀rọ AI Tí Ó Ń Ṣiṣẹ́',
    'hero.ai_description': 'Ìmọ̀ràn àkóónú ọlọ́gbọ́n àti ìṣàkóso',
    
    // Call to Action
    'cta.title': 'Pín Ìtàn Rẹ Pẹ̀lú Àgbáyé',
    'cta.description': 'Darapọ̀ mọ́ àwọn ẹgbẹẹgbẹ̀rún onkọ̀wé tí ó ń pín àwọn ìtàn pàtàkì. Gba àkọlé àkọ́kọ́ rẹ lọ́fẹ̀ẹ́, dé ọ̀dọ̀ àwọn onkàwé àgbáyé, kí ó sì jẹ́ kí ohùn rẹ gbọ́.',
    'cta.start_writing': 'Bẹ̀rẹ̀ Kíkọ Ní báyìí',
    'cta.learn_pricing': 'Kọ́ Nípá Iye owó',
    'cta.benefits': 'Àkọlé àkọ́kọ́ lọ́fẹ̀ẹ́ • Ìmọ̀ràn AI • Àtìlẹ́yìn èdè púpọ̀',
    
    // Admin Dashboard
    'admin.dashboard': 'Pátákó ìṣàkóso Admin',
    'admin.posts': 'Àwọn àkọlé',
    'admin.users': 'Àwọn olùmúlò',
    'admin.comments': 'Àwọn àkọlé',
    'admin.analytics': 'Ìtúpalẹ̀',
    'admin.settings': 'Àwọn ètò',
    'admin.total_posts': 'Lápapọ̀ Àwọn Àkọlé',
    'admin.pending_posts': 'Àwọn Àkọlé Tí Ń Dúró',
    'admin.active_users': 'Àwọn Olùmúlò Tí Ó Ń Ṣiṣẹ́',
    'admin.total_views': 'Lápapọ̀ Àwọn Wíwo',
    'admin.approve': 'Gbà',
    'admin.reject': 'Kọ̀',
    'admin.feature': 'Yàn',
    'admin.review': 'Àyẹ̀wò',
    
    // Errors
    'error.page_not_found': 'Kò rí ojú-ìwé',
    'error.post_not_found': 'Kò rí àkọlé',
    'error.biography_not_found': 'Kò rí ìtàn ayé',
    'error.category_not_found': 'Kò rí àlù',
    'error.unauthorized': 'Ìwọlé tí à kọ̀',
    'error.server_error': 'Àṣìṣe ẹ̀rọ server',
    'error.network_error': 'Àṣìṣe asọ̀pọ̀ nẹ́twọ́kì',
    'error.try_again': 'Jọ̀wọ́ gbìyànjú lẹ́ẹ̀kan si',
    
    // Time formats
    'time.now': 'ní báyìí',
    'time.minutes_ago': 'ìṣẹ́jú sẹ́yìn',
    'time.hours_ago': 'wákàtí sẹ́yìn',
    'time.days_ago': 'ọjọ́ sẹ́yìn',
    'time.weeks_ago': 'ọ̀sẹ̀ sẹ́yìn',
    'time.months_ago': 'oṣù sẹ́yìn',
    'time.years_ago': 'ọdún sẹ́yìn',
    
    // Accessibility
    'accessibility.toggle_theme': 'Yípada kókó-ọ̀rọ̀',
    'accessibility.toggle_menu': 'Yípada àtòjọ aṣàyàn',
    'accessibility.increase_text': 'Mú ìwọ̀n ọ̀rọ̀ pọ́ si',
    'accessibility.decrease_text': 'Dín ìwọ̀n ọ̀rọ̀ kù',
    'accessibility.skip_to_content': 'Fò sí àkóónú',
    
    // Common phrases
    'common.welcome': 'Káàbọ́',
    'common.hello': 'Báwo',
    'common.goodbye': 'Ó dàbọ̀',
    'common.thank_you': 'E ṣé',
    'common.please': 'Jọ̀wọ́',
    'common.yes': 'Bẹ́ẹ̀ni',
    'common.no': 'Ràrá',
    'common.maybe': 'Bóya',
    'common.ok': 'Ó dára',
    'common.and': 'àti',
    'common.or': 'tàbí',
    'common.with': 'pẹ̀lú',
    'common.by': 'nípa sẹ́',
    'common.from': 'láti',
    'common.to': 'sí',
  },
};

// Helper functions for date/time formatting in different languages
export function formatRelativeTime(date: Date, languageCode: string = 'en'): string {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  const intervals = {
    year: 31536000,
    month: 2592000,
    week: 604800,
    day: 86400,
    hour: 3600,
    minute: 60,
  };
  
  for (const [unit, seconds] of Object.entries(intervals)) {
    const interval = Math.floor(diffInSeconds / seconds);
    if (interval >= 1) {
      return `${interval} ${getTranslation(languageCode, `time.${unit}s_ago` as TranslationKey)}`;
    }
  }
  
  return getTranslation(languageCode, 'time.now');
}

// Helper function to get translation with fallback
export function getTranslation(languageCode: string, key: TranslationKey): string {
  const languageTranslations = translations[languageCode as keyof typeof translations];
  if (!languageTranslations) {
    return translations[defaultLanguage.code][key] || key;
  }
  return languageTranslations[key] || translations[defaultLanguage.code][key] || key;
}

// Helper function to detect user's preferred language
export function detectUserLanguage(): string {
  // Check localStorage first
  const storedLanguage = localStorage.getItem('language');
  if (storedLanguage) {
    try {
      const parsed = JSON.parse(storedLanguage);
      return parsed.code || defaultLanguage.code;
    } catch {
      return defaultLanguage.code;
    }
  }
  
  // Check browser language
  const browserLanguage = navigator.language.split('-')[0];
  if (supportedLanguages.some(lang => lang.code === browserLanguage)) {
    return browserLanguage;
  }
  
  return defaultLanguage.code;
}

// Helper function to get language direction (for future RTL support)
export function getLanguageDirection(languageCode: string): 'ltr' | 'rtl' {
  // Most supported languages are LTR
  // Add RTL languages here if needed in the future
  const rtlLanguages = ['ar', 'he', 'fa', 'ur'];
  return rtlLanguages.includes(languageCode) ? 'rtl' : 'ltr';
}

// Helper function to pluralize based on language rules
export function pluralize(count: number, languageCode: string, singularKey: TranslationKey): string {
  const translation = getTranslation(languageCode, singularKey);
  
  // Simple pluralization rules - can be extended for complex language rules
  if (count === 1) {
    return `1 ${translation}`;
  }
  
  return `${count} ${translation}`;
}
