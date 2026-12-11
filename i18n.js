// Global Multi-Language Support (World + Ethiopian Languages) & Enhanced Readability
(function () {
  const LANGUAGES = [
    { code: 'aa', name: 'Afar (Qafaraf)', sortKey: 'Afar' },
    { code: 'am', name: 'Amharic (አማርኛ)', sortKey: 'Amharic' },
    { code: 'ar', name: 'Arabic (العربية)', sortKey: 'Arabic', dir: 'rtl' },
    { code: 'bn', name: 'Bengali (বাংলা)', sortKey: 'Bengali' },
    { code: 'zh', name: 'Chinese (中文)', sortKey: 'Chinese' },
    { code: 'en', name: 'English', sortKey: 'English' },
    { code: 'fr', name: 'French (Français)', sortKey: 'French' },
    { code: 'de', name: 'German (Deutsch)', sortKey: 'German' },
    { code: 'hi', name: 'Hindi (हिन्दी)', sortKey: 'Hindi' },
    { code: 'it', name: 'Italian (Italiano)', sortKey: 'Italian' },
    { code: 'ja', name: 'Japanese (日本語)', sortKey: 'Japanese' },
    { code: 'ko', name: 'Korean (한국어)', sortKey: 'Korean' },
    { code: 'om', name: 'Oromo (Afaan Oromoo)', sortKey: 'Oromo' },
    { code: 'pt', name: 'Portuguese (Português)', sortKey: 'Portuguese' },
    { code: 'ru', name: 'Russian (Русский)', sortKey: 'Russian' },
    { code: 'sid', name: 'Sidama (Sidaamu Afoo)', sortKey: 'Sidama' },
    { code: 'so', name: 'Somali (Af Soomaali)', sortKey: 'Somali' },
    { code: 'es', name: 'Spanish (Español)', sortKey: 'Spanish' },
    { code: 'sw', name: 'Swahili (Kiswahili)', sortKey: 'Swahili' },
    { code: 'ti', name: 'Tigrinya (ትግርኛ)', sortKey: 'Tigrinya' },
    { code: 'tr', name: 'Turkish (Türkçe)', sortKey: 'Turkish' },
    { code: 'vi', name: 'Vietnamese (Tiếng Việt)', sortKey: 'Vietnamese' },
    { code: 'wal', name: 'Wolaytta (Wolayttattuwa)', sortKey: 'Wolaytta' }
  ].sort((a, b) => a.sortKey.localeCompare(b.sortKey));

  // Comprehensive phrase dictionary covering UI navigation, headers, buttons, and labels
  const DICT = {
    en: {},
    am: {
      "Welcome": "እንኳን ደህና መጡ",
      "Home": "መነሻ",
      "Recharge": "ገንዘብ ሙላ",
      "Withdrawal": "ገንዘብ አውጣ",
      "Invite": "ጋብዝ",
      "Lucky Spin": "ዕድለኛ መንኮራኩር",
      "Balance": "ቀሪ ሂሳብ",
      "Current balance": "የአሁኑ ቀሪ ሂሳብ",
      "Today :": "ዛሬ :",
      "Income:": "ገቢ:",
      "Frozen:": "የታገደ:",
      "Freeze": "የታገደ",
      "Honor Roll": "የክብር ዝርዝር",
      "Withdrawal successful": "ገንዘብ ማውጣት ተሳክቷል",
      "Grab": "ትዕዛዝ ያዝ",
      "Order": "ትዕዛዝ",
      "Bill": "ሂሳብ",
      "Account Details": "የመለያ ዝርዝር",
      "Invitation Code:": "የግብዣ ኮድ:",
      "Copy Link": "ሊንክ ቅዳ",
      "Total": "ጠቅላላ",
      "Details": "ዝርዝር",
      "Service Center": "የአገልግሎት ማዕከል",
      "Personal": "የግል",
      "Team Report": "የቡድን ሪፖርት",
      "Message": "መልዕክት",
      "Notification": "ማሳወቂያ",
      "Profile": "መገለጫ",
      "Address": "አድራሻ",
      "Invite Task": "የግብዣ ተልዕኮ",
      "Sign Out": "ውጣ",
      "Confirm": "አረጋግጥ",
      "Confirm Withdrawal": "ገንዘብ ማውጣትን አረጋግጥ",
      "Enter the amount": "መጠኑን ያስገቡ",
      "Name of the bank": "የባንክ ስም",
      "Name of owner": "የባለቤቱ ስም",
      "Account number": "የሂሳብ ቁጥር",
      "Withdrawal Record": "የገንዘብ ማውጣት ታሪክ",
      "Processing": "በሂደት ላይ",
      "Bank Deposit": "በባንክ ማስገባት",
      "USDT Deposit": "በUSDT ማስገባት",
      "Agent Deposit": "በወኪል ማስገባት",
      "Record": "መዝገብ",
      "Pending": "በመጠባበቅ ላይ",
      "Completed": "ተጠናቋል",
      "Settlement": "ሂሳብ መዝጊያ",
      "Frozen": "የታገደ",
      "Grab Now": "አሁን ያዝ",
      "Auto - Grab": "በራስ-ሰር ያዝ",
      "Stop Grab": "መያዝ አቁም",
      "Notes": "ማስታወሻ",
      "Login": "ግባ",
      "Register": "ተመዝገብ",
      "Password": "የይለፍ ቃል",
      "Language": "ቋንቋ",
      "Select Language": "ቋንቋ ይምረጡ",
      "Enter phone number": "ስልክ ቁጥር ያስገቡ",
      "Enter your password": "የይለፍ ቃልዎን ያስገቡ",
      "Log in": "ግባ",
      "Create a new account": "አዲስ መለያ ይፍጠሩ",
      "Please enter amount": "እባክዎ መጠኑን ያስገቡ",
      "All withdrawals": "ሁሉንም አውጣ",
      "Enter bank name": "የባንክ ስም ያስገቡ",
      "Enter account holder": "የባለቤቱን ስም ያስገቡ",
      "Enter account number": "የሂሳብ ቁጥር ያስገቡ",
    },
    om: {
      "Welcome": "Baga Nagaan Dhuftan",
      "Home": "Mana",
      "Recharge": "Guuti",
      "Withdrawal": "Baasi",
      "Invite": "Affeeri",
      "Lucky Spin": "Geengoo Carraa",
      "Balance": "Haftee Herregaa",
      "Current balance": "Haftee Ammaa",
      "Today :": "Har'a :",
      "Income:": "Galii:",
      "Frozen:": "Kan Dhorkame:",
      "Freeze": "Kan Dhorkame",
      "Honor Roll": "Tarree Kabajaa",
      "Withdrawal successful": "Baasiin milkaa'eera",
      "Grab": "Ajaja Qabi",
      "Order": "Ajaja",
      "Bill": "Herrega",
      "Account Details": "Ibsa Herregaa",
      "Invitation Code:": "Koodii Affeerraa:",
      "Copy Link": "Liinkii Garagalchi",
      "Total": "Ida'ama",
      "Details": "Bal'ina",
      "Service Center": "Giddugala Tajaajilaa",
      "Personal": "Dhuunfaa",
      "Team Report": "Gabaasa Garee",
      "Message": "Ergaa",
      "Notification": "Beeksisa",
      "Profile": "Eenyummaa",
      "Address": "Teessoo",
      "Invite Task": "Hojii Affeerraa",
      "Sign Out": "Ba'i",
      "Confirm": "Mirkaneessi",
      "Confirm Withdrawal": "Baasii Mirkaneessi",
      "Enter the amount": "Hanga maallaqaa galchi",
      "Name of the bank": "Maqaa Baankii",
      "Name of owner": "Maqaa Abbaa Herregaa",
      "Account number": "Lakkoofsa Herregaa",
      "Withdrawal Record": "Galmee Baasii",
      "Processing": "Adeemsa irra jira",
      "Bank Deposit": "Kuusaa Baankii",
      "USDT Deposit": "Kuusaa USDT",
      "Agent Deposit": "Kuusaa Bakka Bu'aa",
      "Record": "Galmee",
      "Pending": "Eegaa jira",
      "Completed": "Xumurameera",
      "Settlement": "Herrega Cufuu",
      "Frozen": "Kan Dhorkame",
      "Grab Now": "Amma Qabi",
      "Auto - Grab": "Ofumaan Qabi",
      "Stop Grab": "Qabuu Dhaabi",
      "Notes": "Hubachiisa",
      "Login": "Seeni",
      "Register": "Galmaa'i",
      "Password": "Jecha Darbii",
      "Language": "Afaan",
      "Select Language": "Afaan Filadhu",
      "Enter phone number": "Lakkoofsa bilbilaa galchi",
      "Enter your password": "Jecha darbii kee galchi",
      "Log in": "Seeni",
      "Create a new account": "Herrega haaraa banadhu",
      "Please enter amount": "Maaloo hanga galchi",
      "All withdrawals": "Hunda baasi",
      "Enter bank name": "Maqaa baankii galchi",
      "Enter account holder": "Maqaa abbaa herregaa galchi",
      "Enter account number": "Lakkoofsa herregaa galchi",
    },
    ti: {
      "Welcome": "እንቋዕ ብደሓን መጻእኩም",
      "Home": "መበገሲ",
      "Recharge": "ገንዘብ ምላእ",
      "Withdrawal": "ገንዘብ ኣውጽእ",
      "Invite": "ዓድም",
      "Lucky Spin": "ዕድለኛ መዘውር",
      "Balance": "ዝተረፈ ሒሳብ",
      "Current balance": "ናይ ሕጂ ሒሳብ",
      "Honor Roll": "ዝርዝር ክብሪ",
      "Withdrawal successful": "ምውጻእ ገንዘብ ተዓዊቱ",
      "Grab": "ትእዛዝ ሓዝ",
      "Order": "ትእዛዝ",
      "Bill": "ሒሳብ",
      "Account Details": "ዝርዝር ሒሳብ",
      "Service Center": "ማእከል ኣገልግሎት",
      "Personal": "ውልቃዊ",
      "Team Report": "ጸብጻብ ጉጅለ",
      "Message": "መልእኽቲ",
      "Address": "ኣድራሻ",
      "Invite Task": "ዕዮ ዕድመ",
      "Sign Out": "ውጻእ",
      "Confirm": "ኣረጋግጽ",
      "Confirm Withdrawal": "ምውጻእ ገንዘብ ኣረጋግጽ",
      "Processing": "ኣብ መስርሕ",
      "Bank Deposit": "ብባንክ ምእታው",
      "USDT Deposit": "ብUSDT ምእታው",
      "Agent Deposit": "ብወኪል ምእታው",
      "Login": "እቶ",
      "Register": "ተመዝገብ",
      "Language": "ቋንቋ",
      "Select Language": "ቋንቋ ይምረጡ",
      "Enter phone number": "ስልክ ቁጥር ያስገቡ",
      "Enter your password": "የይለፍ ቃልዎን ያስገቡ",
      "Log in": "ግባ",
      "Create a new account": "አዲስ መለያ ይፍጠሩ",
      "Please enter amount": "እባክዎ መጠኑን ያስገቡ",
      "All withdrawals": "ሁሉንም አውጣ",
      "Enter bank name": "የባንክ ስም ያስገቡ",
      "Enter account holder": "የባለቤቱን ስም ያስገቡ",
      "Enter account number": "የሂሳብ ቁጥር ያስገቡ",
    },
    so: {
      "Welcome": "Soo Dhawoow",
      "Home": "Bogga Hore",
      "Recharge": "Ku Shub",
      "Withdrawal": "La Bax",
      "Invite": "Martiqaad",
      "Lucky Spin": "Wareegga Nasiibka",
      "Balance": "Haraaga",
      "Current balance": "Haraaga Hadda",
      "Honor Roll": "Liiska Sharafta",
      "Withdrawal successful": "Lacag bixintu way guulaysatay",
      "Grab": "Qabso",
      "Order": "Dalab",
      "Bill": "Xisaab",
      "Account Details": "Faahfaahinta Akoonka",
      "Service Center": "Xarunta Adeegga",
      "Message": "Farriin",
      "Address": "Cinwaan",
      "Sign Out": "Ka Bax",
      "Confirm": "Xaqiiji",
      "Confirm Withdrawal": "Xaqiiji Lacag Bixinta",
      "Processing": "Waa la farsamaynayaa",
      "Bank Deposit": "Dhigaalka Bangiga",
      "USDT Deposit": "Dhigaalka USDT",
      "Agent Deposit": "Dhigaalka Wakiilka",
      "Login": "Soo Gal",
      "Register": "Is Diiwaangeli",
      "Language": "Luqadda"
    },
    wal: {
      "Welcome": "Saro Yiideta",
      "Home": "Keettaa",
      "Recharge": "Miishshaa Gelissa",
      "Withdrawal": "Miishshaa Kessa",
      "Invite": "Xeesa",
      "Lucky Spin": "Anjjuwaa Geengguwaa",
      "Balance": "Attida Miishshaa",
      "Account Details": "Akawuntte Qonccissuwaa",
      "Message": "Kiitaa",
      "Confirm": "Mintta",
      "Confirm Withdrawal": "Kessiyoogaa Mintta",
      "Processing": "Oosuwan de'ees",
      "Language": "Qaalaa"
    },
    sid: {
      "Welcome": "Keere Daggani",
      "Home": "Mine",
      "Recharge": "Woma",
      "Withdrawal": "Fushshi",
      "Invite": "Woshshi",
      "Lucky Spin": "Ayyaana Geengo",
      "Balance": "Gatino Woma",
      "Account Details": "Herregu Taje",
      "Message": "Sokka",
      "Confirm": "Buuxisi",
      "Confirm Withdrawal": "Fushsha Buuxisi",
      "Processing": "Loosu aana no",
      "Language": "Afoo"
    },
    aa: {
      "Welcome": "Nagaay Temeeten",
      "Home": "Buxa",
      "Recharge": "Culsa",
      "Withdrawal": "Ayyuqa",
      "Invite": "Seeca",
      "Balance": "Raqte Lakqo",
      "Message": "Farmo",
      "Confirm": "Diggoysa",
      "Confirm Withdrawal": "Ayyuqa Diggoysa",
      "Processing": "Taamal geytima",
      "Language": "Afa"
    },
    zh: {
      "Welcome": "欢迎",
      "Home": "首页",
      "Recharge": "充值",
      "Withdrawal": "提现",
      "Invite": "邀请",
      "Lucky Spin": "幸运转盘",
      "Balance": "余额",
      "Current balance": "当前余额",
      "Honor Roll": "荣誉榜",
      "Withdrawal successful": "提现成功",
      "Grab": "抢单",
      "Order": "订单",
      "Bill": "账单",
      "Account Details": "账户详情",
      "Service Center": "服务中心",
      "Personal": "个人资料",
      "Team Report": "团队报告",
      "Message": "消息",
      "Address": "地址",
      "Invite Task": "邀请任务",
      "Sign Out": "退出登录",
      "Confirm": "确认",
      "Confirm Withdrawal": "确认提现",
      "Processing": "处理中",
      "Bank Deposit": "银行存款",
      "USDT Deposit": "USDT 充值",
      "Agent Deposit": "代理充值",
      "Login": "登录",
      "Register": "注册",
      "Language": "语言"
    },
    es: {
      "Welcome": "Bienvenido",
      "Home": "Inicio",
      "Recharge": "Recargar",
      "Withdrawal": "Retiro",
      "Invite": "Invitar",
      "Lucky Spin": "Ruleta",
      "Balance": "Saldo",
      "Current balance": "Saldo actual",
      "Honor Roll": "Cuadro de Honor",
      "Withdrawal successful": "Retiro exitoso",
      "Grab": "Capturar",
      "Order": "Pedido",
      "Bill": "Cuenta",
      "Account Details": "Detalles de la Cuenta",
      "Service Center": "Centro de Servicio",
      "Message": "Mensaje",
      "Address": "Dirección",
      "Sign Out": "Cerrar Sesión",
      "Confirm": "Confirmar",
      "Confirm Withdrawal": "Confirmar Retiro",
      "Processing": "En proceso",
      "Bank Deposit": "Depósito Bancario",
      "USDT Deposit": "Depósito USDT",
      "Agent Deposit": "Depósito por Agente",
      "Login": "Iniciar Sesión",
      "Register": "Registrarse",
      "Language": "Idioma"
    },
    ar: {
      "Welcome": "مرحباً",
      "Home": "الرئيسية",
      "Recharge": "شحن الرصيد",
      "Withdrawal": "سحب",
      "Invite": "دعوة",
      "Lucky Spin": "عجلة الحظ",
      "Balance": "الرصيد",
      "Current balance": "الرصيد الحالي",
      "Honor Roll": "قائمة الشرف",
      "Withdrawal successful": "تم السحب بنجاح",
      "Grab": "التقاط",
      "Order": "الطلبات",
      "Bill": "الحساب",
      "Account Details": "تفاصيل الحساب",
      "Service Center": "مركز الخدمة",
      "Message": "الرسائل",
      "Address": "العنوان",
      "Sign Out": "تسجيل الخروج",
      "Confirm": "تأكيد",
      "Confirm Withdrawal": "تأكيد السحب",
      "Processing": "قيد المعالجة",
      "Bank Deposit": "إيداع بنكي",
      "USDT Deposit": "إيداع USDT",
      "Agent Deposit": "إيداع عبر وكيل",
      "Login": "تسجيل الدخول",
      "Register": "إنشاء حساب",
      "Language": "اللغة"
    },
    hi: {
      "Welcome": "स्वागत है",
      "Home": "होम",
      "Recharge": "रिचार्ज",
      "Withdrawal": "निकासी",
      "Invite": "आमंत्रित करें",
      "Lucky Spin": "लकी स्पिन",
      "Balance": "बैलेंस",
      "Current balance": "वर्तमान बैलेंस",
      "Grab": "ऑर्डर लें",
      "Order": "ऑर्डर",
      "Bill": "खाता",
      "Account Details": "खाता विवरण",
      "Message": "संदेश",
      "Confirm": "पुष्टि करें",
      "Confirm Withdrawal": "निकासी की पुष्टि करें",
      "Processing": "प्रक्रिया में",
      "Bank Deposit": "बैंक जमा",
      "USDT Deposit": "USDT जमा",
      "Agent Deposit": "एजेंट जमा",
      "Language": "भाषा"
    },
    fr: {
      "Welcome": "Bienvenue",
      "Home": "Accueil",
      "Recharge": "Recharger",
      "Withdrawal": "Retrait",
      "Invite": "Inviter",
      "Lucky Spin": "Roue Chance",
      "Balance": "Solde",
      "Current balance": "Solde actuel",
      "Grab": "Saisir",
      "Order": "Commande",
      "Bill": "Compte",
      "Account Details": "Détails du Compte",
      "Service Center": "Centre de Service",
      "Message": "Message",
      "Address": "Adresse",
      "Sign Out": "Déconnexion",
      "Confirm": "Confirmer",
      "Confirm Withdrawal": "Confirmer le Retrait",
      "Processing": "En traitement",
      "Bank Deposit": "Dépôt Bancaire",
      "USDT Deposit": "Dépôt USDT",
      "Agent Deposit": "Dépôt Agent",
      "Language": "Langue"
    },
    pt: {
      "Welcome": "Bem-vindo",
      "Home": "Início",
      "Recharge": "Recarregar",
      "Withdrawal": "Saque",
      "Invite": "Convidar",
      "Lucky Spin": "Roleta",
      "Balance": "Saldo",
      "Grab": "Pegar",
      "Order": "Pedido",
      "Bill": "Conta",
      "Confirm": "Confirmar",
      "Confirm Withdrawal": "Confirmar Saque",
      "Processing": "Em processamento",
      "Language": "Idioma"
    },
    ru: {
      "Welcome": "Добро пожаловать",
      "Home": "Главная",
      "Recharge": "Пополнить",
      "Withdrawal": "Вывод",
      "Invite": "Пригласить",
      "Lucky Spin": "Колесо Удачи",
      "Balance": "Баланс",
      "Grab": "Захват",
      "Order": "Заказы",
      "Bill": "Счет",
      "Confirm": "Подтвердить",
      "Confirm Withdrawal": "Подтвердить вывод",
      "Processing": "В обработке",
      "Language": "Язык"
    },
    bn: {
      "Welcome": "স্বাগতম",
      "Home": "হোম",
      "Recharge": "রিচার্জ",
      "Withdrawal": "উত্তোলন",
      "Invite": "আমন্ত্রণ",
      "Balance": "ব্যালেন্স",
      "Confirm": "নিশ্চিত করুন",
      "Confirm Withdrawal": "উত্তোলন নিশ্চিত করুন",
      "Processing": "প্রক্রিয়াধীন",
      "Language": "ভাষা"
    },
    ja: {
      "Welcome": "ようこそ",
      "Home": "ホーム",
      "Recharge": "チャージ",
      "Withdrawal": "出金",
      "Invite": "招待",
      "Lucky Spin": "ラッキースピン",
      "Balance": "残高",
      "Confirm": "確認",
      "Confirm Withdrawal": "出金を確認",
      "Processing": "処理中",
      "Language": "言語"
    },
    de: {
      "Welcome": "Willkommen",
      "Home": "Start",
      "Recharge": "Aufladen",
      "Withdrawal": "Auszahlung",
      "Invite": "Einladen",
      "Lucky Spin": "Glücksrad",
      "Balance": "Guthaben",
      "Confirm": "Bestätigen",
      "Confirm Withdrawal": "Auszahlung bestätigen",
      "Processing": "In Bearbeitung",
      "Language": "Sprache"
    },
    ko: {
      "Welcome": "환영합니다",
      "Home": "홈",
      "Recharge": "충전",
      "Withdrawal": "출금",
      "Invite": "초대",
      "Lucky Spin": "럭키 스핀",
      "Balance": "잔액",
      "Confirm": "확인",
      "Confirm Withdrawal": "출금 확인",
      "Processing": "처리 중",
      "Language": "언어"
    },
    tr: {
      "Welcome": "Hoş Geldiniz",
      "Home": "Ana Sayfa",
      "Recharge": "Yatır",
      "Withdrawal": "Çekim",
      "Invite": "Davet Et",
      "Lucky Spin": "Şans Çarkı",
      "Balance": "Bakiye",
      "Confirm": "Onayla",
      "Confirm Withdrawal": "Çekimi Onayla",
      "Processing": "İşleniyor",
      "Language": "Dil"
    },
    vi: {
      "Welcome": "Chào mừng",
      "Home": "Trang chủ",
      "Recharge": "Nạp tiền",
      "Withdrawal": "Rút tiền",
      "Invite": "Mời bạn",
      "Lucky Spin": "Vòng quay",
      "Balance": "Số dư",
      "Confirm": "Xác nhận",
      "Confirm Withdrawal": "Xác nhận rút tiền",
      "Processing": "Đang xử lý",
      "Language": "Ngôn ngữ"
    },
    it: {
      "Welcome": "Benvenuto",
      "Home": "Home",
      "Recharge": "Ricarica",
      "Withdrawal": "Prelievo",
      "Invite": "Invita",
      "Lucky Spin": "Ruota",
      "Balance": "Saldo",
      "Confirm": "Conferma",
      "Confirm Withdrawal": "Conferma Prelievo",
      "Processing": "In elaborazione",
      "Language": "Lingua"
    },
    sw: {
      "Welcome": "Karibu",
      "Home": "Nyumbani",
      "Recharge": "Weka Pesa",
      "Withdrawal": "Toa Pesa",
      "Invite": "Alika",
      "Lucky Spin": "Gurudumu la Bahati",
      "Balance": "Salio",
      "Confirm": "Thibitisha",
      "Confirm Withdrawal": "Thibitisha Utoaji",
      "Processing": "Inashughulikiwa",
      "Language": "Lugha"
    }
  };


  // Automatic Phone / Tablet / PC Detection & Flexible Viewport Sizing
  function detectDeviceAndAdapt() {
    const ua = navigator.userAgent || '';
    const w = window.innerWidth;
    const isMobileUA = /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
    const isTabletUA = /iPad|Tablet|PlayBook|Silk/i.test(ua) || (isMobileUA && w >= 600);

    let deviceType = 'pc';
    if (w < 600 || (isMobileUA && !isTabletUA && w < 768)) {
      deviceType = 'phone';
    } else if (w < 1024 || isTabletUA) {
      deviceType = 'tablet';
    }

    document.documentElement.setAttribute('data-device', deviceType);
    document.documentElement.classList.remove('device-phone', 'device-tablet', 'device-pc');
    document.documentElement.classList.add('device-' + deviceType);
  }

  window.addEventListener('resize', detectDeviceAndAdapt);
  detectDeviceAndAdapt();

  function getSavedLang() {
    return localStorage.getItem('appLanguage') || 'en';
  }

  function translateTextNodes(langCode) {
    const map = DICT[langCode] || {};
    const langObj = LANGUAGES.find(l => l.code === langCode);
    document.documentElement.dir = langObj && langObj.dir === 'rtl' ? 'rtl' : 'ltr';
    document.documentElement.lang = langCode;

    if (langCode === 'en') return;

    // Translate input placeholders
    document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(el => {
      const ph = el.getAttribute('placeholder').trim();
      if (map[ph]) el.setAttribute('placeholder', map[ph]);
    });


    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const parentTag = node.parentElement && node.parentElement.tagName;
      if (parentTag === 'SCRIPT' || parentTag === 'STYLE' || parentTag === 'OPTION') continue;
      const raw = node.nodeValue;
      const trimmed = raw.trim();
      if (trimmed && map[trimmed]) {
        node.nodeValue = raw.replace(trimmed, map[trimmed]);
      }
    }
  }

  function injectLanguageWidget() {
    // Inject clean larger font scaling & language switcher modal styles
    const style = document.createElement('style');
    style.textContent = `

      /* Flexible Adaptive Layout for Phone, Tablet, and Desktop PC */
      html.device-phone .screen,
      html.device-phone .bottom-nav {
        max-width: 100% !important;
        width: 100% !important;
      }
      html.device-phone .fab-support {
        right: 16px !important;
      }

      html.device-tablet .screen,
      html.device-tablet .app-shell,
      html.device-tablet .bottom-nav {
        max-width: 720px !important;
        width: 100% !important;
      }
      html.device-tablet .fab-support {
        right: calc(50% - 340px) !important;
      }

      html.device-pc body {
        padding: 0 16px;
      }
      html.device-pc .screen,
      html.device-pc .app-shell {
        max-width: 960px !important;
        width: 100% !important;
        box-shadow: 0 0 28px rgba(15, 23, 42, 0.08);
      }
      html.device-pc .bottom-nav {
        max-width: 960px !important;
        width: 100% !important;
        left: 50% !important;
        transform: translateX(-50%) !important;
        height: 64px !important;
      }
      html.device-pc .fab-support {
        right: calc(50% - 455px) !important;
      }
      html.device-pc .hero-banner {
        height: 320px !important;
      }
      html.device-pc .kpi-grid {
        grid-template-columns: repeat(4, 1fr) !important;
      }
      html.device-pc .service-grid {
        grid-template-columns: repeat(4, 1fr) !important;
      }
      html.device-pc .preset-grid {
        grid-template-columns: repeat(3, 1fr) !important;
      }

      /* Increased base font sizes for clear readability across phone and PC */
      body { font-size: 18px !important; }
      .topbar { font-size: 20px !important; height: 52px !important; }
      .nav-item, .nav-btn { font-size: 14px !important; }
      .quick-item { font-size: 13px !important; }
      .balance-title, .balance-label, .amount-title, .bank-label, .section-heading, .service-item, .field-label, .honor-title, .card-title { font-size: 17px !important; }
      .bank-input, .bank-select, .field-input, .field-textarea, .chat-input { font-size: 17px !important; }
      .balance-main, .balance-amount, .balance-hero-val, .kpi-val { font-size: 30px !important; }
      .confirm-btn, .btn-auto-grab, .btn-stop-grab, .save-btn, .btn-primary { font-size: 18px !important; height: 50px !important; }
      .sub-stat, .sub-val, .honor-row, .tip-box, .tips-box, .wd-rec-row, .record-row, .item-meta, .notice-text { font-size: 15px !important; }

      .lang-pill-btn {
        position: absolute;
        right: 12px;
        top: 50%;
        transform: translateY(-50%);
        background: rgba(255, 255, 255, 0.22);
        border: 1px solid rgba(255, 255, 255, 0.45);
        color: inherit;
        border-radius: 999px;
        padding: 4px 10px;
        font: bold 12px "Times New Roman", Times, serif;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        z-index: 25;
      }

      .lang-modal-bg {
        position: fixed;
        inset: 0;
        background: rgba(15, 23, 42, 0.55);
        display: none;
        align-items: center;
        justify-content: center;
        padding: 16px;
        z-index: 9999;
      }
      .lang-modal-bg.open { display: flex; }

      .lang-modal-card {
        background: #ffffff;
        width: 100%;
        max-width: 350px;
        max-height: 82vh;
        border-radius: 14px;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
        color: #0f172a;
      }

      .lang-modal-head {
        background: linear-gradient(90deg, #54b9bc 0%, #3d85d6 100%);
        color: #ffffff;
        padding: 14px 16px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 16px;
        font-weight: bold;
      }

      .lang-search {
        margin: 10px 12px 6px;
        height: 38px;
        border: 1px solid #cbd5e1;
        border-radius: 8px;
        padding: 0 12px;
        font: 14px "Times New Roman", Times, serif;
        outline: none;
      }

      .lang-list-scroll {
        flex: 1;
        overflow-y: auto;
        padding: 6px 12px 14px;
      }

      .lang-group-label {
        font-size: 12px;
        font-weight: bold;
        color: #2563eb;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        margin: 10px 0 6px;
        padding-bottom: 4px;
        border-bottom: 1px solid #e2e8f0;
      }

      .lang-choice-btn {
        width: 100%;
        text-align: left;
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        padding: 10px 12px;
        margin-bottom: 6px;
        font: 15px "Times New Roman", Times, serif;
        color: #0f172a;
        cursor: pointer;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .lang-choice-btn.active {
        background: #eff6ff;
        border-color: #2563eb;
        color: #1d4ed8;
        font-weight: bold;
      }
    `;
    document.head.appendChild(style);

    // Attach language trigger button to .topbar (or top-right of .panel on login/register)
    const curLang = getSavedLang();
    const curObj = LANGUAGES.find(l => l.code === curLang) || LANGUAGES[7];
    const shortBadge = curObj.code.toUpperCase();

    const topbar = document.querySelector('.topbar') || document.querySelector('.panel');
    if (topbar && !document.getElementById('globalLangBtn')) {
      if (getComputedStyle(topbar).position === 'static') {
        topbar.style.position = 'relative';
      }
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'globalLangBtn';
      btn.className = 'lang-pill-btn';
      if (topbar.classList.contains('panel')) {
        btn.style.top = '18px';
        btn.style.transform = 'none';
      }
      btn.innerHTML = `&#127760; <span>${shortBadge}</span>`;
      topbar.appendChild(btn);

      // Build Modal
      const modal = document.createElement('div');
      modal.className = 'lang-modal-bg';
      modal.id = 'globalLangModal';
      modal.innerHTML = `
        <div class="lang-modal-card">
          <div class="lang-modal-head">
            <span>Select Language / ቋንቋ / Afaan</span>
            <button type="button" id="closeLangModalBtn" style="background:none;border:0;color:#fff;font-size:22px;cursor:pointer;line-height:1;">&times;</button>
          </div>
          <input type="text" id="langSearchBox" class="lang-search" placeholder="Search Amharic, Oromo, English, Arabic, Chinese...">
          <div class="lang-list-scroll" id="langListScroll"></div>
        </div>
      `;
      document.body.appendChild(modal);

      function renderLangOptions(filter = '') {
        const q = filter.trim().toLowerCase();
        const matches = LANGUAGES.filter(l => l.name.toLowerCase().includes(q) || l.code.toLowerCase().includes(q));

        const html = matches.map(l => `
          <button type="button" class="lang-choice-btn ${l.code === curLang ? 'active' : ''}" data-code="${l.code}">
            <span>${l.name}</span>
            <span>${l.code === curLang ? '&#10003;' : ''}</span>
          </button>
        `).join('');
        document.getElementById('langListScroll').innerHTML = html || '<div style="text-align:center;padding:20px;color:#64748b;">No language found</div>';

        document.querySelectorAll('.lang-choice-btn').forEach(choice => {
          choice.addEventListener('click', () => {
            localStorage.setItem('appLanguage', choice.dataset.code);
            window.location.reload();
          });
        });
      }

      window.openLanguagePicker = function () {
        renderLangOptions();
        modal.classList.add('open');
      };
      btn.addEventListener('click', window.openLanguagePicker);
      document.getElementById('closeLangModalBtn').addEventListener('click', () => {
        modal.classList.remove('open');
      });
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('open');
      });
      document.getElementById('langSearchBox').addEventListener('input', (e) => {
        renderLangOptions(e.target.value);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    injectLanguageWidget();
    translateTextNodes(getSavedLang());
  });

  // Global Previous-Page Back Button: returns to the exact previous page visited
  document.addEventListener('click', function (e) {
    const backLink = e.target.closest('.back-btn');
    if (!backLink) return;
    try {
      const ref = document.referrer || '';
      const sameOrigin = ref && new URL(ref).origin === window.location.origin && ref !== window.location.href;
      if (sameOrigin || window.history.length > 1) {
        e.preventDefault();
        window.history.back();
      }
    } catch (err) {}
  }, true);
})();
