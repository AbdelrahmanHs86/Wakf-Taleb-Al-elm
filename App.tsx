import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation, useParams } from 'react-router-dom';
import { 
  BookOpen, 
  GraduationCap, 
  Heart, 
  Target, 
  Eye, 
  Gem, 
  Menu, 
  X, 
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  Play,
  ChevronRight,
  ChevronLeft,
  CreditCard,
  Building,
  Send,
  Calendar,
  User,
  Clock,
  Users,
  Share2,
  Download,
  Image as ImageIcon,
  Video,
  FileText,
  Home,
  Layers,
  MessageCircle,
  ArrowUp,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Code,
  Palette,
  Layout as LayoutIcon,
  Type,
  Quote,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// -- MOCK DATA --

const SLIDES = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
    title: "بناء الإنسان .. نهضة للأوطان",
    subtitle: "نستثمر في العقول لنبني مستقبلاً مشرقاً للأمة عبر برامج تعليمية وتربوية متكاملة.",
    cta: "اكتشف مشاريعنا",
    link: "/projects"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
    title: "نصنع قادة المستقبل",
    subtitle: "نقدم المنح الدراسية والدورات التدريبية لتمكين الشباب وتطوير مهاراتهم.",
    cta: "المنح والبرامج",
    link: "/scholarships"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
    title: "وقفٌ مستدام .. أجرٌ لا ينقطع",
    subtitle: "ساهم معنا في وقفية طالب العلم، صدقة جارية تنفعك في حياتك وبعد مماتك.",
    cta: "ساهم الآن",
    link: "/contact"
  }
];

const PROJECTS = [
  {
    id: 1,
    title: "كفالة طالب جامعي",
    category: "كفالات",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "دعم الطالب الجامعي بالمصاريف الدراسية والمعيشية لضمان استمراره في التحصيل العلمي. يهدف المشروع لتخفيف العبء المادي عن كاهل الطلاب المتميزين.",
    details: "يعاني آلاف الطلاب المتميزين من صعوبة إكمال تعليمهم الجامعي بسبب الظروف المادية الصعبة. يأتي مشروع كفالة طالب جامعي ليسد هذه الثغرة، حيث نوفر للطالب الرسوم الجامعية، السكن، ومصروفاً شهرياً يغطي احتياجاته الأساسية، مما يتيح له التفرغ التام للتحصيل العلمي والإبداع.",
    raised: 75,
    goal: 50000,
    donors: 145,
    updates: [
      { date: "20 أكتوبر 2023", title: "توزيع المنح الدراسية", content: "تم توزيع الدفعة الأولى من المنح على 50 طالب وطالبة." },
      { date: "15 سبتمبر 2023", title: "انتهاء المقابلات", content: "تم الانتهاء من مقابلات الطلاب المتقدمين للمنحة." },
      { date: "01 سبتمبر 2023", title: "بدء التسجيل", content: "فتح باب التسجيل للطلاب الراغبين في الحصول على المنحة." }
    ],
    stories: [
      { name: "أحمد سعيد", role: "طالب هندسة", content: "بفضل الله ثم دعم الوقف، تمكنت من شراء الحاسوب اللازم لدراستي وإكمال مشروعي للتخرج.", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" },
      { name: "فاطمة العمري", role: "طالبة طب", content: "كانت المصاريف الدراسية عائقاً كبيراً، ولكن كفالة الوقف أزالت هذا الهم وجعلتني أركز على تفوقي.", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" }
    ]
  },
  {
    id: 2,
    title: "الصحفي الشامل",
    category: "تدريب",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "برنامج تدريبي مكثف لتأهيل كوادر إعلامية محترفة في الصحافة الحديثة.",
    details: "برنامج يمتد لـ 6 أشهر يهدف لتخريج صحفيين متمكنين من أدوات الإعلام الجديد، التصوير، المونتاج، وكتابة المحتوى.",
    raised: 40,
    goal: 15000,
    donors: 42,
    updates: [
      { date: "10 نوفمبر 2023", title: "ورشة عمل التصوير", content: "إقامة ورشة عمل ميدانية لتدريب الطلاب على فنون التصوير الصحفي." }
    ],
    stories: [
      { name: "يوسف كمال", role: "خريج البرنامج", content: "البرنامج فتح لي آفاقاً واسعة في مجال العمل الصحفي، وأعمل الآن كمراسل لقناة إخبارية.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" }
    ]
  },
  {
    id: 3,
    title: "كفالة طالب يتيم",
    category: "كفالات",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "رعاية شاملة للطلاب الأيتام وتوفير احتياجاتهم الأساسية والتعليمية.",
    details: "رعاية شاملة للأيتام تشمل الجوانب التعليمية والتربوية والصحية.",
    raised: 90,
    goal: 30000,
    donors: 320,
    updates: [],
    stories: []
  },
  {
    id: 4,
    title: "الهندسة العكسية",
    category: "تدريب",
    image: "https://images.unsplash.com/photo-1581092921461-eab62e97a783?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "دورات متخصصة في فهم وتحليل التكنولوجيا الحديثة وإعادة هندستها.",
    details: "دورة تقنية متقدمة لطلاب الهندسة.",
    raised: 20,
    goal: 12000,
    donors: 15,
    updates: [],
    stories: []
  },
  {
    id: 5,
    title: "كرتونة رمضان",
    category: "إغاثة",
    image: "https://images.unsplash.com/photo-1615462553046-d33682914197?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "توفير المواد الغذائية الأساسية لطلاب العلم وعائلاتهم خلال الشهر الفضيل.",
    details: "مشروع موسمي لتوزيع السلال الغذائية.",
    raised: 100,
    goal: 25000,
    donors: 500,
    updates: [],
    stories: []
  },
  {
    id: 6,
    title: "وقفية التعليم",
    category: "وقف",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "مشروع وقفي ريعه يوجه للصرف على الأنشطة الرئيسية وتأهيل الطلاب.",
    details: "صدقة جارية يصرف ريعها على مشاريع الوقف المستدامة.",
    raised: 55,
    goal: 100000,
    donors: 89,
    updates: [],
    stories: []
  }
];

const NEWS_DATA = [
  {
    id: 1,
    title: "تخريج الدفعة الخامسة من برنامج المنح الجامعية",
    date: "12 أكتوبر 2023",
    category: "أخبار الوقف",
    image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    summary: "احتفل الوقف بتخريج 50 طالباً وطالبة من مختلف الجامعات التركية ضمن برنامج المنح السنوي.",
    content: `
      <p>في أجواء مليئة بالفرح والسرور، احتفل وقف طالب العلم بتخريج الدفعة الخامسة من طلاب المنح الجامعية، والبالغ عددهم 50 طالباً وطالبة من مختلف التخصصات العلمية والإنسانية.</p>
      <p>أقيم الحفل في مدينة اسطنبول بحضور رئيس مجلس الإدارة وعدد من الشخصيات الأكاديمية والداعمين. وقد ألقى الدكتور عبدالله العثمان كلمة أشاد فيها بجهود الطلاب وتفوقهم الدراسي، مؤكداً استمرار الوقف في دعم مسيرة العلم والتعليم.</p>
      <p>تضمن الحفل فقرات متنوعة وتكريم الطلاب الأوائل، واختتم بتوزيع الشهادات والتقاط الصور التذكارية. يعكس هذا الإنجاز التزام الوقف برسالته في بناء الكفاءات والقيادات المميزة.</p>
    `
  },
  {
    id: 2,
    title: "توقيع اتفاقية شراكة استراتيجية مع جامعة اسطنبول",
    date: "05 سبتمبر 2023",
    category: "شراكات",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    summary: "تهدف الاتفاقية لتوفير مقاعد دراسية مخفضة لطلاب الوقف وتبادل الخبرات الأكاديمية.",
    content: `
      <p>وقع وقف طالب العلم اتفاقية تعاون استراتيجي مع جامعة اسطنبول، تهدف إلى تعزيز التعاون الأكاديمي وتوفير فرص تعليمية متميزة للطلاب.</p>
      <p>وبموجب هذه الاتفاقية، ستقدم الجامعة خصومات خاصة لطلاب الوقف، بالإضافة إلى تنظيم برامج تدريبية مشتركة وورش عمل. تأتي هذه الخطوة ضمن سعي الوقف لتوسيع شبكة شراكاته مع المؤسسات التعليمية العريقة.</p>
    `
  },
  {
    id: 3,
    title: "انطلاق المخيم الصيفي التربوي للطلاب",
    date: "15 يوليو 2023",
    category: "فعاليات",
    image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    summary: "بدأت فعاليات المخيم الصيفي الذي يركز على بناء المهارات القيادية وتعزيز القيم الأخلاقية.",
    content: `
      <p>انطلقت صباح اليوم فعاليات المخيم الصيفي التربوي الذي ينظمه وقف طالب العلم لطلابه المكفولين، بمشاركة أكثر من 100 طالب.</p>
      <p>يستمر المخيم لمدة أسبوعين، ويتضمن برنامجاً مكثفاً من الأنشطة الثقافية والرياضية والورش التدريبية التي تهدف إلى صقل شخصية الطالب وتنمية مهاراته القيادية والاجتماعية.</p>
    `
  }
];

const MEDIA_DATA = [
  { type: 'video', src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3', title: 'وثائقي: قصة نجاح طالب' },
  { type: 'image', src: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655', title: 'حفل التخرج السنوي' },
  { type: 'image', src: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1', title: 'توزيع المنح الدراسية' },
  { type: 'video', src: 'https://images.unsplash.com/photo-1427504746696-ea5abd7dfe03', title: 'ملخص أنشطة عام 2023' },
  { type: 'image', src: 'https://images.unsplash.com/photo-1531482615713-2afd69097998', title: 'ورشة عمل الإعلام' },
  { type: 'image', src: 'https://images.unsplash.com/photo-1577896337127-9964e1eb560e', title: 'زيارة الوفد الإداري' },
];

const COURSES_DATA = [
  {
    id: 1,
    title: "دبلوم الإعلام الرقمي",
    instructor: "د. أحمد خليل",
    date: "15 مارس 2024",
    duration: "3 أشهر",
    students: 120,
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "برنامج شامل يغطي أساسيات الإعلام الجديد، صناعة المحتوى، إدارة منصات التواصل الاجتماعي، والتسويق الرقمي.",
    curriculum: [
      "مدخل إلى الإعلام الرقمي",
      "كتابة المحتوى الإبداعي",
      "أساسيات التصوير والمونتاج",
      "استراتيجيات التسويق الرقمي"
    ]
  },
  {
    id: 2,
    title: "أساسيات البحث العلمي",
    instructor: "أ. سارة المحمد",
    date: "20 مارس 2024",
    duration: "4 أسابيع",
    students: 85,
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "دورة تهدف لتمكين الطلاب من أدوات البحث العلمي وكتابة الأوراق البحثية وفق المعايير الأكاديمية.",
    curriculum: [
      "مناهج البحث العلمي",
      "أدوات جمع البيانات",
      "التحليل الإحصائي",
      "الكتابة الأكاديمية والتوثيق"
    ]
  }
];

const TEAM_DATA = [
  { name: "د. عبدالله العثمان", role: "رئيس مجلس الإدارة", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
  { name: "أ. فاطمة الزهراء", role: "مديرة البرامج التعليمية", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
  { name: "م. كريم حسن", role: "مدير العلاقات العامة", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
  { name: "أ. يوسف كمال", role: "المشرف المالي", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
];

// -- SHARED COMPONENTS --

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// --- Lazy Image Component ---
const LazyImage = ({ src, alt, className = "", imgClassName = "" }: { src: string, alt: string, className?: string, imgClassName?: string }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  
  return (
    <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
      {!isLoaded && (
        <div className="absolute inset-0 bg-slate-200 animate-pulse flex items-center justify-center">
          <ImageIcon className="text-slate-300 w-8 h-8 opacity-50" />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
        className={`${imgClassName} transition-opacity duration-700 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
};

// --- Floating Socials Component ---
const FloatingSocials = () => {
  const [showScroll, setShowScroll] = useState(false);
  const [showSocials, setShowSocials] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      if (!showScroll && window.scrollY > 400) {
        setShowScroll(true);
      } else if (showScroll && window.scrollY <= 400) {
        setShowScroll(false);
      }
    };
    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, [showScroll]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-center gap-4">
      {/* Scroll to Top */}
      <AnimatePresence>
        {showScroll && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={scrollToTop}
            className="w-12 h-12 bg-slate-800 text-white rounded-full shadow-lg shadow-slate-900/20 flex items-center justify-center hover:bg-slate-700 transition-colors"
            aria-label="عودة للأعلى"
          >
            <ArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Expanded Socials */}
      <AnimatePresence>
        {showSocials && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="flex flex-col gap-3 mb-2"
          >
            <a href="#" className="w-12 h-12 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform"><Facebook size={24} /></a>
            <a href="#" className="w-12 h-12 bg-sky-500 text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform"><Twitter size={24} /></a>
            <a href="#" className="w-12 h-12 bg-pink-600 text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform"><Instagram size={24} /></a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Actions */}
      <div className="flex gap-3">
         <button 
           onClick={() => setShowSocials(!showSocials)}
           className="w-14 h-14 bg-wakf-blue text-white rounded-full shadow-lg shadow-blue-900/20 flex items-center justify-center hover:bg-blue-800 transition-colors"
         >
           <Share2 size={24} className={showSocials ? "rotate-45 transition-transform" : "transition-transform"} />
         </button>
         
         <a 
           href="https://wa.me/905551234567" 
           target="_blank" 
           rel="noopener noreferrer"
           className="w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg shadow-green-900/20 flex items-center justify-center hover:scale-110 transition-transform animate-bounce"
           aria-label="تواصل عبر واتساب"
         >
           <MessageCircle size={32} />
         </a>
      </div>
    </div>
  );
};

const Breadcrumbs = ({ items }: { items: { label: string; link?: string }[] }) => (
  <nav className="flex items-center justify-center gap-2 text-sm text-slate-300 mb-6 flex-wrap" aria-label="Breadcrumb">
    <Link to="/" className="hover:text-white transition-colors flex items-center gap-1">
      <Home size={14} />
      <span>الرئيسية</span>
    </Link>
    {items.map((item, index) => (
      <React.Fragment key={index}>
        <ChevronLeft size={14} className="text-white/40" />
        {item.link ? (
          <Link to={item.link} className="hover:text-white transition-colors">{item.label}</Link>
        ) : (
          <span className="text-wakf-green font-bold">{item.label}</span>
        )}
      </React.Fragment>
    ))}
  </nav>
);

const PageHeader = ({ title, subtitle, image, breadcrumbItems }: { title: string; subtitle: string; image?: string; breadcrumbItems?: { label: string; link?: string }[] }) => (
  <section className="relative h-[45vh] min-h-[350px] flex items-center justify-center overflow-hidden bg-wakf-dark">
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-black/60 z-10" />
      <LazyImage 
        src={image || "https://images.unsplash.com/photo-1544928147-79a72f4a2f97?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"} 
        alt={title} 
        className="w-full h-full absolute inset-0"
        imgClassName="w-full h-full object-cover" 
      />
    </div>
    <div className="container mx-auto px-6 relative z-20 text-center pt-10">
      {breadcrumbItems && <Breadcrumbs items={breadcrumbItems} />}
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }}>
        <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6 drop-shadow-lg">{title}</h1>
        <div className="w-24 h-1.5 bg-wakf-green mx-auto rounded-full mb-6"></div>
        <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed">{subtitle}</p>
      </motion.div>
    </div>
  </section>
);

const DonateModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [amount, setAmount] = useState<number | null>(100);
  const [customAmount, setCustomAmount] = useState('');
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'bank' | null>('card');

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const handleDonate = () => {
    setStep(2);
    setTimeout(() => {
      setStep(3); // Success state
    }, 2000);
  };

  const reset = () => {
    setStep(1);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      >
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl relative"
        >
          <div className="bg-gradient-to-l from-wakf-blue to-wakf-dark p-6 text-white flex justify-between items-center">
            <h3 className="text-xl font-bold font-heading">تبرع الآن</h3>
            <button onClick={reset} className="hover:bg-white/20 p-2 rounded-full transition-colors"><X size={20} /></button>
          </div>

          <div className="p-8">
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-3">اختر مبلغ التبرع</label>
                  <div className="grid grid-cols-4 gap-3">
                    {[50, 100, 200, 500].map((val) => (
                      <button 
                        key={val}
                        onClick={() => { setAmount(val); setCustomAmount(''); }}
                        className={`py-2 rounded-xl border-2 font-bold transition-all ${amount === val ? 'border-wakf-green bg-green-50 text-wakf-green' : 'border-slate-200 text-slate-500 hover:border-wakf-blue/50'}`}
                      >
                        {val}
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 relative">
                     <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                     <input 
                       type="number" 
                       placeholder="مبلغ آخر" 
                       value={customAmount}
                       onChange={(e) => { setCustomAmount(e.target.value); setAmount(null); }}
                       className="w-full pr-8 pl-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-wakf-blue focus:ring-1 focus:ring-wakf-blue transition-all"
                     />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-3">طريقة الدفع</label>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => setPaymentMethod('card')}
                      className={`flex-1 p-4 rounded-xl border-2 flex items-center justify-center gap-2 transition-all ${paymentMethod === 'card' ? 'border-wakf-blue bg-blue-50 text-wakf-blue' : 'border-slate-200 text-slate-500'}`}
                    >
                      <CreditCard size={20} />
                      <span className="font-bold">بطاقة بنكية</span>
                    </button>
                    <button 
                      onClick={() => setPaymentMethod('bank')}
                      className={`flex-1 p-4 rounded-xl border-2 flex items-center justify-center gap-2 transition-all ${paymentMethod === 'bank' ? 'border-wakf-blue bg-blue-50 text-wakf-blue' : 'border-slate-200 text-slate-500'}`}
                    >
                      <Building size={20} />
                      <span className="font-bold">تحويل بنكي</span>
                    </button>
                  </div>
                </div>

                <button 
                  onClick={handleDonate}
                  className="w-full py-4 bg-wakf-green text-white rounded-xl font-bold text-lg shadow-lg shadow-wakf-green/30 hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
                >
                  <span>إتمام التبرع</span>
                  <Heart size={20} fill="currentColor" />
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="flex flex-col items-center justify-center py-10">
                <div className="w-16 h-16 border-4 border-slate-200 border-t-wakf-green rounded-full animate-spin mb-4"></div>
                <p className="text-slate-500 font-bold">جاري معالجة طلبك...</p>
              </div>
            )}

            {step === 3 && (
              <div className="text-center py-6">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-wakf-green mx-auto mb-6">
                  <CheckCircle2 size={40} />
                </div>
                <h4 className="text-2xl font-bold text-slate-800 mb-2">شكراً لعطائك!</h4>
                <p className="text-slate-500 mb-8">تم استلام تبرعك بنجاح.</p>
                <button onClick={reset} className="px-8 py-3 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition-colors">إغلاق</button>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const Navbar = ({ onDonate }: { onDonate: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'الرئيسية', path: '/' },
    { name: 'عن الوقف', path: '/about' },
    { name: 'المشاريع', path: '/projects' },
    { name: 'المنح والبرامج', path: '/scholarships' },
    { name: 'الأخبار', path: '/news' },
    { name: 'الصور والفيديو', path: '/media' },
  ];

  const isHome = location.pathname === '/';
  const navClass = scrolled || !isHome 
    ? 'glass shadow-md py-2' 
    : 'bg-gradient-to-b from-black/60 to-transparent py-4';
    
  const textClass = scrolled || !isHome ? 'text-slate-600 hover:text-wakf-blue' : 'text-white/90 hover:text-white';
  const logoTextClass = scrolled || !isHome ? 'text-wakf-blue' : 'text-white';
  const logoSpanClass = scrolled || !isHome ? 'text-wakf-green' : 'text-wakf-gold';
  const mobileBtnClass = scrolled || !isHome ? 'text-wakf-blue' : 'text-white';

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${navClass}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3">
          <div className="h-10 w-auto">
             <img src="https://i.imgur.com/8nMIBht.png" alt="وقف طالب العلم" className="h-full w-full object-contain drop-shadow-md" />
          </div>
          <div className={`text-xl md:text-2xl font-heading font-bold ${logoTextClass} hidden sm:block`}>
            وقف <span className={logoSpanClass}>طالب العلم</span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className={`font-medium transition-colors font-heading text-base ${textClass} ${location.pathname === link.path ? 'font-bold underline underline-offset-8 decoration-wakf-green' : ''}`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <button 
            onClick={onDonate}
            className="px-6 py-2.5 bg-gradient-to-r from-wakf-green to-emerald-500 text-white rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2 border border-white/20"
          >
            <span>تبرع الآن</span>
            <Heart size={18} fill="white" />
          </button>
        </div>

        <button className={`lg:hidden ${mobileBtnClass}`} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-slate-100 shadow-xl overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-2">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path}
                  className={`text-lg font-heading text-slate-700 py-3 border-b border-slate-100 hover:text-wakf-blue hover:pl-2 transition-all ${location.pathname === link.path ? 'text-wakf-blue font-bold' : ''}`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/contact" className="text-lg font-heading text-slate-700 py-3 border-b border-slate-100 hover:text-wakf-blue hover:pl-2 transition-all" onClick={() => setIsOpen(false)}>
                تواصل معنا
              </Link>
              <button 
                onClick={() => { onDonate(); setIsOpen(false); }}
                className="mt-4 px-6 py-4 bg-wakf-blue text-white rounded-xl text-center font-bold flex items-center justify-center gap-2"
              >
                <span>تبرع الآن</span>
                <Heart size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-wakf-dark text-white pt-20 pb-10 relative overflow-hidden">
     <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-wakf-blue via-wakf-green to-wakf-gold"></div>
    <div className="container mx-auto px-6 relative z-10">
      <div className="grid md:grid-cols-4 gap-12 mb-16">
        <div>
          <div className="flex items-center gap-3 mb-6 bg-white/5 p-3 rounded-xl w-fit backdrop-blur-sm">
            <img src="https://i.imgur.com/8nMIBht.png" alt="Logo" className="w-8 h-8 object-contain" />
            <span className="text-xl font-heading font-bold">وقف طالب العلم</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed mb-6">
            نعمل معاً لبناء جيل متعلم، مثقف، وقادر على قيادة المستقبل. مساهمتكم تصنع الفرق في حياة المئات.
          </p>
          <div className="flex gap-3">
             {[1,2,3,4].map(i => (
               <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-wakf-green flex items-center justify-center transition-all hover:-translate-y-1">
                 <div className="w-4 h-4 bg-current rounded-sm opacity-50"></div>
               </a>
             ))}
          </div>
        </div>
        <div>
          <h4 className="text-lg font-bold font-heading mb-6 text-wakf-gold">روابط سريعة</h4>
          <ul className="space-y-3 text-slate-300 text-sm">
            <li><Link to="/" className="hover:text-white hover:translate-x-1 transition-all inline-block">الرئيسية</Link></li>
            <li><Link to="/about" className="hover:text-white hover:translate-x-1 transition-all inline-block">من نحن</Link></li>
            <li><Link to="/projects" className="hover:text-white hover:translate-x-1 transition-all inline-block">المشاريع</Link></li>
            <li><Link to="/scholarships" className="hover:text-white hover:translate-x-1 transition-all inline-block">المنح والبرامج</Link></li>
            <li><Link to="/news" className="hover:text-white hover:translate-x-1 transition-all inline-block">الأخبار</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-bold font-heading mb-6 text-wakf-gold">مجالات الدعم</h4>
          <ul className="space-y-3 text-slate-300 text-sm">
            <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">كفالة يتيم</a></li>
            <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">المنح الجامعية</a></li>
            <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">التدريب المهني</a></li>
            <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">السكن الطلابي</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-bold font-heading mb-6 text-wakf-gold">القائمة البريدية</h4>
          <p className="text-slate-400 text-sm mb-4">اشترك ليصلك جديد مشاريعنا وأخبارنا</p>
          <div className="flex gap-2">
            <input type="email" placeholder="بريدك الإلكتروني" className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-wakf-green transition-colors" />
            <button className="bg-wakf-green hover:bg-emerald-600 px-3 py-2 rounded-lg text-white transition-colors"><CheckCircle2 size={18} /></button>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-400">
        <p>© 2024 وقف طالب العلم. جميع الحقوق محفوظة.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <Link to="/dev-kit" className="hover:text-white flex items-center gap-2"><Code size={16}/> عدة المطور</Link>
          <a href="#" className="hover:text-white">سياسة الخصوصية</a>
          <a href="#" className="hover:text-white">الشروط والأحكام</a>
        </div>
      </div>
    </div>
  </footer>
);

const Layout = ({ children, onDonate }: { children?: React.ReactNode, onDonate: () => void }) => (
  <div className="flex flex-col min-h-screen">
    <Navbar onDonate={onDonate} />
    <main className="flex-grow">
      {children}
    </main>
    <Footer />
    <FloatingSocials />
  </div>
);

// -- PAGES --

// 1. HOME PAGE
const HomePage = ({ onDonate }: { onDonate: () => void }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((prev) => (prev + 1) % SLIDES.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Hero Slideshow */}
      <section className="relative h-[100vh] min-h-[600px] overflow-hidden bg-slate-900">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-black/40 z-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10" />
            <img src={SLIDES[current].image} alt="Hero" className="w-full h-full object-cover" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 z-20 flex items-center justify-center text-center px-6">
          <div className="max-w-4xl mx-auto mt-16">
            <motion.div
              key={`text-${current}`}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <span className="inline-block py-1 px-4 rounded-full bg-white/10 backdrop-blur-md text-wakf-gold border border-white/20 text-sm font-bold mb-6">
                وقف تركي خيري مستقل
              </span>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-extrabold text-white leading-tight mb-6 drop-shadow-lg">
                {SLIDES[current].title}
              </h1>
              <p className="text-lg md:text-xl text-slate-200 mb-10 leading-relaxed max-w-2xl mx-auto drop-shadow-md font-light">
                {SLIDES[current].subtitle}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to={SLIDES[current].link || '/projects'} className="px-8 py-4 bg-wakf-green hover:bg-emerald-600 text-white rounded-full font-bold shadow-lg shadow-wakf-green/20 hover:-translate-y-1 transition-all flex items-center gap-2">
                  <span>{SLIDES[current].cta}</span>
                  <ArrowLeft size={20} />
                </Link>
                <Link to="/media" className="px-8 py-4 glass text-white hover:bg-white hover:text-wakf-blue rounded-full font-bold transition-all flex items-center gap-2 group">
                  <Play size={18} fill="currentColor" className="group-hover:scale-110 transition-transform" />
                  <span>شاهد الفيديو</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
        <div className="absolute bottom-10 left-0 right-0 z-30 flex justify-center gap-2">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${idx === current ? 'w-12 bg-wakf-green' : 'w-4 bg-white/30 hover:bg-white'}`}
            />
          ))}
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-20 bg-wakf-blue relative text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-x-reverse divide-white/10">
            {[
              { label: "طالب مستفيد", value: "2,500+" },
              { label: "دورة تدريبية", value: "120+" },
              { label: "مشروع وقفي", value: "15" },
              { label: "شريك نجاح", value: "50+" }
            ].map((stat, idx) => (
              <div key={idx} className="p-4">
                <div className="text-4xl md:text-5xl font-bold font-heading mb-2 text-wakf-gold">{stat.value}</div>
                <div className="text-blue-100 font-medium text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold text-slate-800">أبرز المشاريع</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {PROJECTS.slice(0, 3).map((project) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col"
              >
                <div className="h-48 overflow-hidden relative">
                   <LazyImage 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover"
                   />
                   <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold text-wakf-blue">{project.category}</div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold font-heading text-slate-800 mb-3">{project.title}</h3>
                  <p className="text-slate-500 text-sm mb-6 flex-grow">{project.description}</p>
                  <div className="flex gap-2">
                    <button onClick={onDonate} className="flex-1 py-2.5 bg-slate-800 hover:bg-wakf-blue text-white rounded-xl font-bold transition-colors text-sm flex items-center justify-center gap-2">
                      <span>تبرع الآن</span>
                      <Heart size={14} />
                    </button>
                    <Link to={`/projects/${project.id}`} className="px-4 py-2.5 border border-slate-200 hover:border-wakf-blue hover:text-wakf-blue rounded-xl transition-colors">
                      <ArrowLeft size={18} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/projects" className="inline-block px-8 py-3 border-2 border-wakf-blue text-wakf-blue rounded-xl font-bold hover:bg-wakf-blue hover:text-white transition-colors">عرض كل المشاريع</Link>
          </div>
        </div>
      </section>
    </>
  );
};

// 2. PROJECT DETAILS PAGE
const ProjectDetailsPage = ({ onDonate }: { onDonate: () => void }) => {
  const { id } = useParams();
  const project = PROJECTS.find(p => p.id === Number(id));
  const [activeTab, setActiveTab] = useState<'details' | 'updates' | 'stories'>('details');

  if (!project) return <div className="py-32 text-center text-xl">المشروع غير موجود</div>;

  return (
    <>
      <PageHeader 
        title={project.title} 
        subtitle={project.category} 
        image={project.image} 
        breadcrumbItems={[
            { label: 'المشاريع', link: '/projects' },
            { label: project.title }
        ]}
      />
      <section className="py-16 bg-white min-h-screen">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Main Content */}
            <div className="lg:w-2/3">
              {/* Tabs */}
              <div className="flex gap-6 border-b border-slate-100 mb-8 overflow-x-auto">
                 <button 
                    onClick={() => setActiveTab('details')}
                    className={`pb-4 text-lg font-bold transition-colors whitespace-nowrap ${activeTab === 'details' ? 'text-wakf-blue border-b-2 border-wakf-blue' : 'text-slate-400 hover:text-slate-600'}`}
                 >
                    تفاصيل المشروع
                 </button>
                 <button 
                    onClick={() => setActiveTab('updates')}
                    className={`pb-4 text-lg font-bold transition-colors whitespace-nowrap ${activeTab === 'updates' ? 'text-wakf-blue border-b-2 border-wakf-blue' : 'text-slate-400 hover:text-slate-600'}`}
                 >
                    آخر التحديثات
                 </button>
                 <button 
                    onClick={() => setActiveTab('stories')}
                    className={`pb-4 text-lg font-bold transition-colors whitespace-nowrap ${activeTab === 'stories' ? 'text-wakf-blue border-b-2 border-wakf-blue' : 'text-slate-400 hover:text-slate-600'}`}
                 >
                    قصص نجاح
                 </button>
              </div>

              {/* Tab Content */}
              <div className="min-h-[400px]">
                {activeTab === 'details' && (
                   <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="prose max-w-none text-slate-600 leading-loose">
                    <p className="text-lg mb-6">{project.description}</p>
                    <p className="mb-6">{project.details || project.description}</p>
                    
                    <h3 className="text-2xl font-heading font-bold text-slate-800 mt-10 mb-4">أثر مساهمتك</h3>
                    <ul className="list-disc pr-6 space-y-3">
                      <li>المساهمة في بناء جيل متعلم وقادر على العطاء.</li>
                      <li>تفريج كربة طالب علم ومساعدته في تحقيق حلمه.</li>
                      <li>صدقة جارية يستمر أجرها بانتفاع الطالب بعلمه.</li>
                    </ul>

                    <div className="mt-10 bg-slate-50 p-6 rounded-2xl border border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="font-bold text-slate-800 block">شارك الخير</span>
                        <span className="text-sm text-slate-500">الدال على الخير كفاعله</span>
                      </div>
                      <div className="flex gap-2">
                        <button className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-blue-600 hover:border-blue-600 transition-colors"><Share2 size={18}/></button>
                        <button className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-green-600 hover:border-green-600 transition-colors"><Mail size={18}/></button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'updates' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    {project.updates && project.updates.length > 0 ? (
                      <div className="space-y-8 relative before:absolute before:inset-0 before:left-auto before:right-[1.3rem] before:h-full before:w-0.5 before:bg-slate-200">
                        {project.updates.map((update, idx) => (
                           <div key={idx} className="relative pr-12">
                              <div className="absolute top-0 right-0 w-11 h-11 bg-white border-4 border-wakf-blue rounded-full flex items-center justify-center z-10">
                                <Activity size={20} className="text-wakf-blue" />
                              </div>
                              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                                 <span className="text-sm font-bold text-wakf-green mb-2 block">{update.date}</span>
                                 <h4 className="text-xl font-bold text-slate-800 mb-2">{update.title}</h4>
                                 <p className="text-slate-600">{update.content}</p>
                              </div>
                           </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-10 text-slate-400">لا توجد تحديثات حالياً لهذا المشروع.</div>
                    )}
                  </motion.div>
                )}

                {activeTab === 'stories' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid gap-6">
                    {project.stories && project.stories.length > 0 ? (
                      project.stories.map((story, idx) => (
                        <div key={idx} className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex gap-6 items-start">
                           <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 border-2 border-white shadow-md">
                              <LazyImage 
                                src={story.image || "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"} 
                                alt={story.name} 
                                className="w-full h-full"
                                imgClassName="w-full h-full object-cover"
                              />
                           </div>
                           <div>
                              <Quote className="text-wakf-gold mb-2 opacity-50 fill-current" size={24} />
                              <p className="text-slate-700 italic text-lg leading-relaxed mb-4">"{story.content}"</p>
                              <div>
                                <h5 className="font-bold text-slate-800">{story.name}</h5>
                                <span className="text-sm text-slate-500">{story.role}</span>
                              </div>
                           </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-10 text-slate-400">سيتم إضافة قصص النجاح قريباً.</div>
                    )}
                  </motion.div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:w-1/3">
              <div className="sticky top-24 bg-white border border-slate-100 rounded-3xl p-8 shadow-xl shadow-slate-200/50">
                <div className="mb-8">
                  <div className="flex justify-between text-sm font-bold text-slate-600 mb-2">
                    <span>تم جمع: ${project.raised ? (project.goal * project.raised / 100).toLocaleString() : 0}</span>
                    <span>الهدف: ${project.goal.toLocaleString()}</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-wakf-green rounded-full shadow-[0_0_10px_rgba(120,192,69,0.5)]" style={{ width: `${project.raised}%` }}></div>
                  </div>
                  <div className="flex justify-between items-center mt-4 text-sm">
                    <div className="flex items-center gap-1 text-slate-500">
                       <Users size={16} />
                       <span>{project.donors || 12} متبرع</span>
                    </div>
                    <div className="text-wakf-blue font-bold text-lg">{project.raised}%</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <button onClick={onDonate} className="w-full py-4 bg-wakf-blue hover:bg-blue-800 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 animate-pulse hover:animate-none">
                    <span>تبرع الآن</span>
                    <Heart size={20} fill="currentColor" />
                  </button>
                  <div className="grid grid-cols-3 gap-2">
                    {[50, 100, 200].map(amt => (
                      <button key={amt} onClick={onDonate} className="py-2 border border-slate-200 rounded-lg font-bold text-slate-600 hover:border-wakf-green hover:bg-green-50 hover:text-wakf-green transition-colors">
                        ${amt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-slate-100">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-wakf-green shrink-0">
                      <CheckCircle2 size={24} />
                    </div>
                    <p className="text-sm text-slate-500">
                      تبرعك آمن ويذهب مباشرة لدعم هذا المشروع تحت إشراف وقف طالب العلم.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

// 3. SCHOLARSHIPS PAGE
const ScholarshipsPage = () => (
  <>
    <PageHeader 
      title="المنح والبرامج" 
      subtitle="نقدم فرصاً تعليمية وتدريبية متميزة لبناء مستقبل واعد." 
      image="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
      breadcrumbItems={[{ label: 'المنح والبرامج' }]}
    />
    <section className="py-16 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8">
          {COURSES_DATA.map((course) => (
            <motion.div 
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 flex flex-col md:flex-row"
            >
              <div className="md:w-2/5 h-64 md:h-auto relative">
                <LazyImage src={course.image} alt={course.title} className="w-full h-full" imgClassName="w-full h-full object-cover" />
                <div className="absolute top-4 right-4 bg-wakf-green text-white px-3 py-1 rounded-lg text-sm font-bold shadow-md">
                   {course.duration}
                </div>
              </div>
              <div className="p-6 md:w-3/5 flex flex-col">
                <h3 className="text-xl font-bold font-heading text-slate-800 mb-2">{course.title}</h3>
                <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
                  <User size={14} />
                  <span>{course.instructor}</span>
                  <span className="mx-2">•</span>
                  <Calendar size={14} />
                  <span>{course.date}</span>
                </div>
                <p className="text-slate-600 text-sm mb-6 flex-grow">{course.description}</p>
                <button className="w-full py-2.5 border-2 border-wakf-blue text-wakf-blue rounded-xl font-bold hover:bg-wakf-blue hover:text-white transition-colors flex items-center justify-center gap-2">
                  <span>سجل الآن</span>
                  <ArrowLeft size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </>
);

// 4. PROJECTS PAGE
const ProjectsPage = ({ onDonate }: { onDonate: () => void }) => (
  <>
    <PageHeader 
      title="مشاريعنا" 
      subtitle="مشاريع نوعية تهدف لخدمة طالب العلم وبناء المجتمع."
      breadcrumbItems={[{ label: 'المشاريع' }]}
    />
    <section className="py-16 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col"
            >
              <div className="h-48 overflow-hidden relative">
                 <LazyImage 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover"
                 />
                 <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold text-wakf-blue">{project.category}</div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold font-heading text-slate-800 mb-3">{project.title}</h3>
                <p className="text-slate-500 text-sm mb-6 flex-grow">{project.description}</p>
                <div className="mb-6">
                  <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
                    <span>${(project.goal * project.raised / 100).toLocaleString()}</span>
                    <span>{project.raised}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-wakf-green rounded-full" style={{ width: `${project.raised}%` }}></div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={onDonate} className="flex-1 py-2.5 bg-slate-800 hover:bg-wakf-blue text-white rounded-xl font-bold transition-colors text-sm flex items-center justify-center gap-2">
                    <span>تبرع الآن</span>
                    <Heart size={14} />
                  </button>
                  <Link to={`/projects/${project.id}`} className="px-4 py-2.5 border border-slate-200 hover:border-wakf-blue hover:text-wakf-blue rounded-xl transition-colors">
                    <ArrowLeft size={18} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </>
);

// 5. ABOUT PAGE
const AboutPage = () => (
  <>
    <PageHeader 
      title="من نحن" 
      subtitle="وقف طالب العلم.. مؤسسة وقفية تركية تسعى للريادة في خدمة العلم وأهله."
      image="https://images.unsplash.com/photo-1577896337127-9964e1eb560e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
      breadcrumbItems={[{ label: 'من نحن' }]}
    />
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-heading font-bold text-slate-800 mb-6">رؤيتنا ورسالتنا</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-blue-50 text-wakf-blue rounded-full flex items-center justify-center shrink-0">
                  <Eye size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">الرؤية</h3>
                  <p className="text-slate-600 leading-relaxed">الريادة العالمية في صناعة النماذج الوقفية التعليمية المتميزة التي تبني الإنسان وتنهض بالأوطان.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-green-50 text-wakf-green rounded-full flex items-center justify-center shrink-0">
                  <Target size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">الرسالة</h3>
                  <p className="text-slate-600 leading-relaxed">تمكين طلاب العلم المتميزين من خلال توفير بيئة تعليمية وتربوية متكاملة، عبر مشاريع وقفية مستدامة وشراكات استراتيجية فاعلة.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
             <div className="absolute -top-4 -right-4 w-24 h-24 bg-wakf-gold/20 rounded-full blur-xl"></div>
             <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-wakf-blue/10 rounded-full blur-xl"></div>
             <LazyImage 
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="About Us" 
                className="rounded-3xl shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500"
                imgClassName="w-full h-auto rounded-3xl"
             />
          </div>
        </div>

        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold text-slate-800">فريق العمل</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {TEAM_DATA.map((member, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-slate-50 p-6 rounded-3xl text-center hover:bg-white hover:shadow-xl transition-all border border-slate-100 group"
              >
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-4 border-4 border-white shadow-lg group-hover:scale-105 transition-transform">
                   <LazyImage src={member.image} alt={member.name} className="w-full h-full" imgClassName="w-full h-full object-cover" />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-1">{member.name}</h3>
                <p className="text-wakf-blue text-sm">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  </>
);

// 6. NEWS PAGE
const NewsPage = () => (
  <>
    <PageHeader 
      title="الأخبار والفعاليات" 
      subtitle="تابع أحدث أخبار الوقف وأنشطته وفعالياته المختلفة."
      breadcrumbItems={[{ label: 'الأخبار' }]}
    />
    <section className="py-16 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {NEWS_DATA.map((item) => (
            <div key={item.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-slate-100 flex flex-col">
              <div className="h-56 relative overflow-hidden group">
                <LazyImage 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold text-wakf-blue">{item.category}</div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-2 text-slate-400 text-xs font-bold mb-3">
                  <Calendar size={14} />
                  <span>{item.date}</span>
                </div>
                <h3 className="text-xl font-bold font-heading text-slate-800 mb-3 hover:text-wakf-blue transition-colors cursor-pointer">{item.title}</h3>
                <p className="text-slate-500 text-sm mb-4 flex-grow line-clamp-3">{item.summary}</p>
                <a href="#" className="inline-flex items-center gap-1 text-wakf-green font-bold text-sm hover:gap-2 transition-all">
                  اقرأ المزيد <ArrowLeft size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);

// 7. MEDIA PAGE
const MediaPage = () => (
  <>
    <PageHeader 
      title="الصور والفيديو" 
      subtitle="توثيق مرئي لأنشطة الوقف وبرامجه."
      breadcrumbItems={[{ label: 'المكتبة الإعلامية' }]}
    />
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {MEDIA_DATA.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="break-inside-avoid relative rounded-2xl overflow-hidden group cursor-pointer"
            >
              <LazyImage src={item.src} alt={item.title} className="w-full h-auto" imgClassName="w-full h-auto" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                {item.type === 'video' ? (
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white border border-white/40">
                    <Play size={32} fill="white" />
                  </div>
                ) : (
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white border border-white/40">
                    <ImageIcon size={24} />
                  </div>
                )}
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-sm font-bold">{item.title}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </>
);

// 8. CONTACT PAGE
const ContactPage = () => (
  <>
    <PageHeader 
      title="تواصل معنا" 
      subtitle="نسعد بتواصلكم واستفساراتكم."
      breadcrumbItems={[{ label: 'اتصل بنا' }]}
    />
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
             <h3 className="text-2xl font-bold font-heading text-slate-800 mb-6">أرسل لنا رسالة</h3>
             <form className="space-y-4">
               <div className="grid md:grid-cols-2 gap-4">
                 <div>
                   <label className="block text-sm font-bold text-slate-700 mb-2">الاسم</label>
                   <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-wakf-blue transition-colors" placeholder="اسمك الكامل" />
                 </div>
                 <div>
                   <label className="block text-sm font-bold text-slate-700 mb-2">البريد الإلكتروني</label>
                   <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-wakf-blue transition-colors" placeholder="example@email.com" />
                 </div>
               </div>
               <div>
                 <label className="block text-sm font-bold text-slate-700 mb-2">الموضوع</label>
                 <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-wakf-blue transition-colors" placeholder="عنوان رسالتك" />
               </div>
               <div>
                 <label className="block text-sm font-bold text-slate-700 mb-2">الرسالة</label>
                 <textarea rows={5} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-wakf-blue transition-colors" placeholder="اكتب رسالتك هنا..."></textarea>
               </div>
               <button className="w-full py-4 bg-wakf-blue text-white rounded-xl font-bold shadow-lg hover:bg-blue-800 transition-colors flex items-center justify-center gap-2">
                 <span>إرسال الرسالة</span>
                 <Send size={18} />
               </button>
             </form>
          </div>
          
          <div className="space-y-8">
            <div className="bg-wakf-dark text-white p-8 rounded-3xl shadow-lg relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-wakf-green/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
               <h3 className="text-2xl font-bold font-heading mb-8 relative z-10">معلومات الاتصال</h3>
               <div className="space-y-6 relative z-10">
                 <div className="flex items-start gap-4">
                   <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                     <MapPin size={24} className="text-wakf-green" />
                   </div>
                   <div>
                     <span className="block text-slate-400 text-sm mb-1">العنوان</span>
                     <p className="font-bold">Akşemsettin Mah. Fatih Blv. No:123<br/>Fatih / Istanbul / Turkey</p>
                   </div>
                 </div>
                 <div className="flex items-start gap-4">
                   <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                     <Phone size={24} className="text-wakf-green" />
                   </div>
                   <div>
                     <span className="block text-slate-400 text-sm mb-1">الهاتف</span>
                     <p className="font-bold" dir="ltr">+90 555 123 45 67</p>
                   </div>
                 </div>
                 <div className="flex items-start gap-4">
                   <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                     <Mail size={24} className="text-wakf-green" />
                   </div>
                   <div>
                     <span className="block text-slate-400 text-sm mb-1">البريد الإلكتروني</span>
                     <p className="font-bold">info@wakf-student.org</p>
                   </div>
                 </div>
               </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
               <h3 className="text-xl font-bold font-heading text-slate-800 mb-6">ساعات العمل</h3>
               <div className="space-y-3 text-slate-600">
                 <div className="flex justify-between pb-3 border-b border-slate-100">
                   <span>الاثنين - الجمعة</span>
                   <span className="font-bold">9:00 ص - 6:00 م</span>
                 </div>
                 <div className="flex justify-between pb-3 border-b border-slate-100">
                   <span>السبت</span>
                   <span className="font-bold">10:00 ص - 2:00 م</span>
                 </div>
                 <div className="flex justify-between">
                   <span>الأحد</span>
                   <span className="font-bold text-red-500">مغلق</span>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </>
);

const App = () => {
  const [isDonateOpen, setIsDonateOpen] = useState(false);

  return (
    <Router>
      <ScrollToTop />
      <Layout onDonate={() => setIsDonateOpen(true)}>
        <Routes>
          <Route path="/" element={<HomePage onDonate={() => setIsDonateOpen(true)} />} />
          <Route path="/projects" element={<ProjectsPage onDonate={() => setIsDonateOpen(true)} />} />
          <Route path="/projects/:id" element={<ProjectDetailsPage onDonate={() => setIsDonateOpen(true)} />} />
          <Route path="/scholarships" element={<ScholarshipsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/media" element={<MediaPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<div className="h-[50vh] flex items-center justify-center text-2xl">صفحة غير موجودة</div>} />
        </Routes>
      </Layout>
      <DonateModal isOpen={isDonateOpen} onClose={() => setIsDonateOpen(false)} />
    </Router>
  );
};

export default App;