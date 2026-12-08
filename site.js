/* ============================================================
   قصر البارون — site settings, suites and extra translations
   ✎ Edit SITE below to put in the real phone, WhatsApp, hours and social links.
   ============================================================ */
window.BARON_SITE={
  phone:'+972595556654',   // from the palace's Facebook page
  whatsapp:'972595556654', // international digits only
  email:'',
  instagram:'', facebook:'https://www.facebook.com/profile.php?id=61594185248329', tiktok:'',
  checkin:'14:00', checkout:'12:00',
  hours:{rest:'12:00 – 00:00', breakfast:'07:30 – 11:00', reception:'24/7'},
  exteriorPhoto:'',     // e.g. 'assets/photos/exterior.webp' — a street-side photo of the entrance, shown on the contact page
  analytics:''         // optional: your domain on plausible.io for privacy-friendly visit counts
};
/* real guest reviews (copy them from Google Maps). Leave empty to show only the 'review us on Google' card.
   example: {name:'أحمد', stars:5, text:{ar:'...',en:'...',he:'...'}} */
window.BARON_REVIEWS=[];

/* suites — set price to a number (₪ per night) to show 'from X₪ / night'; null shows an 'ask for the price' button */
window.BARON_SUITES=[
 {id:'jacuzzi',price:null,img:['suite-03','suite-04','suite-06','suite-10'],tags:['jacuzzi','view'],guests:2,
  name:{ar:'جناح الجاكوزي',en:'The Jacuzzi Suite',he:'סוויטת הג׳קוזי'},
  desc:{ar:'جاكوزي خاص تحت سقف خشبي وجدران حجرية، لأمسيات هادئة لشخصين.',en:'A private jacuzzi beneath a timber ceiling and stone walls, for quiet evenings for two.',he:'ג׳קוזי פרטי תחת תקרת עץ וקירות אבן, לערבים שקטים לזוג.'},
  amen:['jacuzzi','wifi','ac','tv','breakfast','minibar']},
 {id:'view',price:null,img:['suite-07','suite-01','suite-02','suite-04'],tags:['view','jacuzzi'],guests:2,
  name:{ar:'جناح الإطلالة',en:'The View Suite',he:'סוויטת הנוף'},
  desc:{ar:'نوافذ ممتدة على جنين وجاكوزي أمام المدينة.',en:'Wide windows over Jenin and a jacuzzi facing the city.',he:'חלונות רחבים אל ג׳נין וג׳קוזי מול העיר.'},
  amen:['view','jacuzzi','wifi','ac','tv','breakfast']},
 {id:'lantern',price:null,img:['suite-05','suite-10','suite-08'],tags:['jacuzzi'],guests:2,
  name:{ar:'جناح الفوانيس',en:'The Lantern Suite',he:'סוויטת הפנסים'},
  desc:{ar:'فوانيس ملوّنة وجدران حجرية ودرج من الحجر البركاني.',en:'Coloured lanterns, stone walls and volcanic-stone steps.',he:'פנסים צבעוניים, קירות אבן ומדרגות אבן געשית.'},
  amen:['jacuzzi','wifi','ac','tv','breakfast']},
 {id:'oriental',price:null,img:['suite-08','suite-09','suite-13'],tags:['family'],guests:3,
  name:{ar:'الجناح الشرقي',en:'The Oriental Suite',he:'הסוויטה המזרחית'},
  desc:{ar:'أثاث مطعّم بالصدف ومجلس عربي وسقف خشبي.',en:'Mother-of-pearl furniture, an Arabic majlis and a timber ceiling.',he:'ריהוט משובץ צדף, מג׳לס ערבי ותקרת עץ.'},
  amen:['wifi','ac','tv','breakfast','majlis']},
 {id:'grand',price:null,img:['suite-12','suite-11','suite-14','suite-06'],tags:['family','view'],guests:4,
  name:{ar:'الجناح الكبير',en:'The Grand Suite',he:'הסוויטה הגדולה'},
  desc:{ar:'مساحة واسعة بمطبخ وجلسة وغرفة نوم مفتوحة، مثالي للعائلة.',en:'An open plan with kitchen, lounge and bedroom, ideal for families.',he:'חלל פתוח עם מטבח, סלון וחדר שינה, אידיאלי למשפחות.'},
  amen:['kitchen','view','wifi','ac','tv','breakfast','majlis']},
 {id:'royal',price:null,img:['suite-02','suite-05','suite-03','suite-01'],tags:['jacuzzi','view','family'],guests:4,
  name:{ar:'الجناح الملكي',en:'The Royal Suite',he:'הסוויטה המלכותית'},
  desc:{ar:'أفخم أجنحة القصر: جاكوزي، إطلالة، وجلسة واسعة لعائلتك.',en:'The palace’s finest: jacuzzi, a view, and a generous lounge for your family.',he:'הסוויטה המפוארת בארמון: ג׳קוזי, נוף וסלון מרווח למשפחה.'},
  amen:['jacuzzi','view','kitchen','wifi','ac','tv','breakfast','majlis']}
];

window.BARON_I18N={
ar:{palaceSub:'BARON PALACE',locExt:'مدخل القصر من الشارع',statViewB:'إطلالة',statView:'على مدينة جنين',suAsk:'اسأل عن السعر',suFrom:'ابتداءً من',suNight:'/ الليلة',rvBy:'— ',locRound:'دوار السينما',locBuilding:'مجمع جنين سيتي سنتر، الطابق العاشر',locAddr1:'مجمع جنين سيتي سنتر، الطابق العاشر — دوار السينما',locGs:'الموقع والصور والاتجاهات',locWs:'ملاحة مباشرة حتى الباب',locCopy:'نسخ العنوان',locCopied:'تم نسخ العنوان ✓',locSee:'شاهد الخريطة',mapText:'',bkReady:'طلبك جاهز — اضغط الزر لفتح واتساب وإرسال الرسالة.',bkOpenWa:'افتح واتساب للإرسال',bkEdit:'تعديل الطلب',hlW1:'فندق',hlW2:'قصر البارون',hlExplore:'استكشف الأجنحة',hlScroll:'مرّر للأسفل',hzT:'جولة في القصر',rlW1:'مطعم',rlW2:'قصر البارون',toTop:'إلى الأعلى',cView:'عرض',hotelNav:'الفندق',events:'المناسبات',gallery:'المعرض',about:'قصتنا',bookNow:'احجز الآن',menuBtn:'القائمة',
 suPageT:'أجنحة القصر',suPageS:'اختر جناحك، وتعرّف على كل تفاصيله قبل أن تصل.',suListT:'اختر جناحك',suListS:'كل الأجنحة تشمل الإفطار والإنترنت والتكييف. اضغط على أي جناح لرؤية الصور والتفاصيل.',fAll:'الكل',fFamily:'عائلي',
 am_jacuzzi:'جاكوزي',am_view:'إطلالة',am_wifi:'إنترنت سريع',am_ac:'تكييف',am_tv:'شاشة ذكية',am_breakfast:'الإفطار',am_minibar:'ميني بار',am_kitchen:'مطبخ',am_majlis:'مجلس عربي',
 suGuests:'ضيوف',suUpTo:'حتى',suDetails:'التفاصيل',suBook:'احجز هذا الجناح',suPrice:'السعر عند الطلب',amT:'في كل جناح',
 polT:'قبل وصولك',polIn:'الدخول والخروج',polInD:'تسجيل الدخول من الساعة',polOutD:'والخروج حتى',polCancel:'الإلغاء والتعديل',polCancelD:'يمكن تعديل أو إلغاء الحجز بالتواصل معنا مسبقًا. تُوضَّح الشروط عند تأكيد الحجز.',polKids:'العائلات والأطفال',polKidsD:'العائلات أهلًا بها. أخبرنا بعدد الأطفال وأعمارهم عند الحجز لنجهّز الجناح.',polPay:'الدفع',polPayD:'يتم تأكيد طريقة الدفع والعربون مع فريق الحجز.',
 ctaSuT:'جناحك بانتظارك',ctaSuP:'أرسل طلبك وسيتواصل معك فريق القصر لتأكيد التفاصيل.',ctaBackHotel:'عن الفندق',
 evPageT:'مناسبات القصر',evPageS:'أعراس، خطوبات، اجتماعات وأمسيات خاصة — بفخامة القصر وعنايته.',evQuote:'اطلب عرض سعر',evTypesT:'لكل مناسبة مكانها',
 ev1:'الأعراس والحفلات',ev1d:'ليلة العمر في ساحة القصر، بين الأضواء والماء والأبراج.',ev2:'الخطوبة وكتب الكتاب',ev2d:'جلسات عائلية أنيقة وضيافة تليق بالبداية.',ev3:'الاجتماعات ورجال الأعمال',ev3d:'قاعات هادئة وخدمة ضيافة لاجتماعاتك وعشاء العمل.',ev4:'أعياد الميلاد والأمسيات الخاصة',ev4d:'نجهّز التفاصيل ونترك لك الاستمتاع.',
 venT:'قاعات وساحات القصر',ven1:'الساحة المفتوحة',ven1d:'تحت السماء، بين النخيل والنهر المضيء.',ven2:'قاعة الشجرة',ven2d:'قاعة داخلية بسقف مزخرف وشجرة في قلبها.',ven3:'الصالات الخاصة',ven3d:'للعائلات واللقاءات الصغيرة بخصوصية كاملة.',venCap:'سعة مرنة حسب المناسبة',
 pkT:'باقات البارون',pkS:'باقات جاهزة يمكن تعديلها حسب رغبتك.',pk1:'الخطوبة الملكية',pk1a:'تجهيز الجلسة والزينة',pk1b:'ضيافة وحلويات',pk1c:'عشاء للعائلتين',pk2:'شهر العسل في القصر',pk2a:'جناح بجاكوزي خاص',pk2b:'عشاء رومانسي في الساحة',pk2c:'إفطار في الجناح',pk3:'عشاء الأعمال',pk3a:'صالة خاصة هادئة',pk3b:'قائمة طعام مختارة',pk3c:'ضيافة طوال الجلسة',pkAsk:'اطلب الباقة',
 ctaEvT:'لنخطط لمناسبتك',ctaEvP:'أخبرنا بالتاريخ وعدد الضيوف ونرسل لك عرضًا مناسبًا.',ctaSeeGal:'شاهد المعرض',
 gaPageT:'معرض القصر',gaPageS:'القصر كما هو، بعدسة الضوء والليل.',
 abPageT:'حكاية القصر',abPageS:'قصرٌ من حجر في قلب جنين، بُني ليكون بيتًا للضيافة.',abT:'من حجر وخشب وضوء',abP1:'قصر البارون فكرة بسيطة: أن تشعر وأنت في جنين أنك ضيف في قصر. أبراج من الحجر، وساحة يجري فيها الماء بين النخيل، وأجنحة دافئة، ومطعم يجمع العائلة حول مائدة واحدة.',abP2:'كل تفصيل هنا صُنع ليمنحك لحظة تتذكرها: من الباب الخشبي المنحوت، إلى الإفطار الفلسطيني في الصباح.',
 valT:'ما نؤمن به',val1:'الضيافة أولًا',val1d:'نستقبلك كما يُستقبل الضيف في البيت الكبير.',val2:'روح المكان',val2d:'حجر وخشب وتفاصيل من ذاكرة فلسطين.',val3:'عناية بالتفاصيل',val3d:'من ترتيب الجناح إلى آخر طبق على المائدة.',
 rvT:'آراء ضيوفنا',rvS:'تجربتك تهمنا. شاركنا رأيك على جوجل واقرأ تقييمات الضيوف.',rvWrite:'اكتب تقييمك',rvRead:'اقرأ التقييمات على جوجل',
 faqT:'أسئلة شائعة',q1:'كيف أحجز جناحًا أو طاولة؟',a1:'اضغط "احجز الآن" واملأ التفاصيل، وسيصلنا طلبك عبر واتساب ونؤكده معك مباشرة.',q2:'ما هي أوقات تسجيل الدخول والخروج؟',a2:'تسجيل الدخول من الساعة',a2b:'، والخروج حتى',q3:'هل يشمل الحجز الإفطار؟',a3:'نعم، يشمل الإفطار في المطعم. يمكن طلب الإفطار في الجناح عند الحجز.',q4:'هل يمكن حجز المطعم لمناسبة خاصة؟',a4:'نعم، من صفحة المناسبات اطلب عرض سعر وسنجهّز لك المكان والقائمة.',q5:'هل المطعم مفتوح لغير نزلاء الفندق؟',a5:'نعم، المطعم مفتوح للجميع ويمكنك حجز طاولة مسبقًا.',q6:'كيف أصل إلى القصر؟',a6:'من صفحة التواصل افتح الموقع في Google Maps أو Waze للملاحة المباشرة.',
 bkT:'احجز في القصر',bkStay:'إقامة',bkTable:'طاولة',bkEvent:'مناسبة',fName:'الاسم',fPhone:'رقم الهاتف',fIn:'تاريخ الوصول',fOut:'تاريخ المغادرة',fSuite:'الجناح',fAny:'أي جناح متاح',fDate:'التاريخ',fTime:'الساعة',fType:'نوع المناسبة',fGuests:'عدد الأشخاص',fNotes:'ملاحظات',fErr:'يرجى كتابة الاسم ورقم هاتف صحيح.',bkSend:'أرسل الطلب عبر واتساب',bkNote:'لن يتم تأكيد الحجز إلا بعد رد فريق القصر.',
 waHello:'مرحبًا قصر البارون، أود',waStay:'حجز إقامة',waTable:'حجز طاولة في المطعم',waEvent:'طلب عرض سعر لمناسبة',waAsk:'الاستفسار عن قصر البارون',
 cxCall:'اتصل أو راسلنا',cxCallB:'اتصال',cxHours:'ساعات العمل',cxBreakfast:'الإفطار',cxReception:'الاستقبال',cxFollow:'تابعنا',soon:'قريبًا',
 contactText:'نسعد بخدمتك للحجز أو أي استفسار — عبر الهاتف، واتساب، أو زيارتنا في القصر.',
 ftAbout:'فندق ومطعم بروح القصور في قلب جنين.',ftPages:'الصفحات',ftVisit:'زورونا',ftRights:'جميع الحقوق محفوظة',
 title_suites:'الأجنحة',title_events:'المناسبات',title_gallery:'المعرض',title_about:'قصتنا'},
en:{palaceSub:'قصر البارون',locExt:'The palace entrance from the street',statViewB:'Views',statView:'over the city of Jenin',suAsk:'Ask for the price',suFrom:'From',suNight:'/ night',rvBy:'— ',locRound:'Cinema Roundabout',locBuilding:'Jenin City Center, 10th floor',locAddr1:'Jenin City Center, 10th floor — Cinema Roundabout',locGs:'Location, photos & directions',locWs:'Turn-by-turn to the door',locCopy:'Copy address',locCopied:'Address copied ✓',locSee:'See the map',mapText:'',bkReady:'Your request is ready — tap the button to open WhatsApp and send it.',bkOpenWa:'Open WhatsApp to send',bkEdit:'Edit request',hlW1:'The Hotel',hlW2:'Baron Palace',hlExplore:'Explore the suites',hlScroll:'Scroll',hzT:'A walk through the palace',rlW1:'The Restaurant',rlW2:'Baron Palace',toTop:'Back to top',cView:'View',hotelNav:'Hotel',events:'Events',gallery:'Gallery',about:'Our Story',bookNow:'Book now',menuBtn:'Menu',
 suPageT:'The Palace Suites',suPageS:'Choose your suite and discover every detail before you arrive.',suListT:'Choose your suite',suListS:'Every suite includes breakfast, Wi-Fi and air conditioning. Tap a suite for photos and details.',fAll:'All',fFamily:'Family',
 am_jacuzzi:'Jacuzzi',am_view:'View',am_wifi:'Fast Wi-Fi',am_ac:'Air conditioning',am_tv:'Smart TV',am_breakfast:'Breakfast',am_minibar:'Minibar',am_kitchen:'Kitchen',am_majlis:'Arabic majlis',
 suGuests:'guests',suUpTo:'Up to',suDetails:'Details',suBook:'Book this suite',suPrice:'Price on request',amT:'In every suite',
 polT:'Before you arrive',polIn:'Check-in & check-out',polInD:'Check-in from',polOutD:'· check-out until',polCancel:'Changes & cancellation',polCancelD:'Bookings can be changed or cancelled by contacting us in advance. Terms are confirmed with your booking.',polKids:'Families & children',polKidsD:'Families are welcome. Tell us the number and ages of children so we can prepare the suite.',polPay:'Payment',polPayD:'Payment method and deposit are confirmed with our reservations team.',
 ctaSuT:'Your suite awaits',ctaSuP:'Send your request and the palace team will contact you to confirm.',ctaBackHotel:'About the hotel',
 evPageT:'Palace Events',evPageS:'Weddings, engagements, meetings and private evenings — with the palace’s grandeur and care.',evQuote:'Request a quote',evTypesT:'A place for every occasion',
 ev1:'Weddings & celebrations',ev1d:'The night of a lifetime in the palace courtyard, among lights, water and towers.',ev2:'Engagements',ev2d:'Elegant family gatherings and hospitality worthy of a new beginning.',ev3:'Meetings & business',ev3d:'Quiet halls and hospitality for meetings and business dinners.',ev4:'Birthdays & private evenings',ev4d:'We prepare the details; you enjoy the moment.',
 venT:'Halls & courtyards',ven1:'The open courtyard',ven1d:'Under the sky, among palms and the glowing river.',ven2:'The Tree Hall',ven2d:'An indoor hall with an ornate ceiling and a tree at its heart.',ven3:'Private lounges',ven3d:'For families and small gatherings in full privacy.',venCap:'Flexible capacity per event',
 pkT:'Baron packages',pkS:'Ready-made packages, tailored to your wishes.',pk1:'The Royal Engagement',pk1a:'Seating and décor',pk1b:'Hospitality & sweets',pk1c:'Dinner for both families',pk2:'Honeymoon at the Palace',pk2a:'Suite with private jacuzzi',pk2b:'Romantic courtyard dinner',pk2c:'Breakfast in the suite',pk3:'Business Dinner',pk3a:'Quiet private lounge',pk3b:'Curated menu',pk3c:'Hospitality throughout',pkAsk:'Request package',
 ctaEvT:'Let’s plan your event',ctaEvP:'Tell us the date and number of guests and we’ll send a tailored offer.',ctaSeeGal:'See the gallery',
 gaPageT:'Palace Gallery',gaPageS:'The palace as it is, through light and night.',
 abPageT:'The Palace Story',abPageS:'A stone palace in the heart of Jenin, built to be a home of hospitality.',abT:'Of stone, timber and light',abP1:'Baron Palace is a simple idea: to feel, in Jenin, like a guest in a palace. Stone towers, a courtyard where water runs between palms, warm suites, and a restaurant that gathers the family around one table.',abP2:'Every detail is made to give you a moment to remember — from the carved wooden door to a Palestinian breakfast in the morning.',
 valT:'What we believe',val1:'Hospitality first',val1d:'We welcome you as a guest of the great house.',val2:'Spirit of place',val2d:'Stone, timber and details from Palestinian memory.',val3:'Care for detail',val3d:'From preparing your suite to the last dish on the table.',
 rvT:'Guest reviews',rvS:'Your experience matters to us. Share your review on Google and read what guests say.',rvWrite:'Write a review',rvRead:'Read reviews on Google',
 faqT:'Frequently asked',q1:'How do I book a suite or a table?',a1:'Tap “Book now”, fill in the details, and your request reaches us on WhatsApp to confirm directly.',q2:'What are check-in and check-out times?',a2:'Check-in from',a2b:', check-out until',q3:'Is breakfast included?',a3:'Yes, breakfast in the restaurant is included. In-suite breakfast can be requested when booking.',q4:'Can I book the restaurant for a private event?',a4:'Yes — request a quote from the Events page and we’ll prepare the venue and menu.',q5:'Is the restaurant open to non-hotel guests?',a5:'Yes, the restaurant is open to everyone and you can reserve a table in advance.',q6:'How do I get to the palace?',a6:'From the Contact page, open the location in Google Maps or Waze for direct navigation.',
 bkT:'Book at the palace',bkStay:'Stay',bkTable:'Table',bkEvent:'Event',fName:'Name',fPhone:'Phone number',fIn:'Arrival',fOut:'Departure',fSuite:'Suite',fAny:'Any available suite',fDate:'Date',fTime:'Time',fType:'Event type',fGuests:'Guests',fNotes:'Notes',fErr:'Please enter your name and a valid phone number.',bkSend:'Send request via WhatsApp',bkNote:'Your booking is confirmed only after the palace team replies.',
 waHello:'Hello Baron Palace, I would like',waStay:'to book a stay',waTable:'to reserve a restaurant table',waEvent:'a quote for an event',waAsk:'to ask about Baron Palace',
 cxCall:'Call or message us',cxCallB:'Call',cxHours:'Opening hours',cxBreakfast:'Breakfast',cxReception:'Reception',cxFollow:'Follow us',soon:'Coming soon',
 contactText:'We’re happy to help with bookings or any question — by phone, WhatsApp, or at the palace.',
 ftAbout:'A hotel and restaurant with the soul of a palace, in the heart of Jenin.',ftPages:'Pages',ftVisit:'Visit',ftRights:'All rights reserved',
 title_suites:'Suites',title_events:'Events',title_gallery:'Gallery',title_about:'Our Story'},
he:{palaceSub:'BARON PALACE',locExt:'הכניסה לארמון מהרחוב',statViewB:'נוף',statView:'על העיר ג׳נין',suAsk:'לבירור מחיר',suFrom:'החל מ־',suNight:'/ ללילה',rvBy:'— ',locRound:'כיכר הקולנוע',locBuilding:'ג׳נין סיטי סנטר, קומה 10',locAddr1:'ג׳נין סיטי סנטר, קומה 10 — כיכר הקולנוע',locGs:'מיקום, תמונות והנחיות',locWs:'ניווט עד הדלת',locCopy:'העתקת הכתובת',locCopied:'הכתובת הועתקה ✓',locSee:'לצפייה במפה',mapText:'',bkReady:'הבקשה מוכנה — הקישו כדי לפתוח וואטסאפ ולשלוח.',bkOpenWa:'פתיחת וואטסאפ לשליחה',bkEdit:'עריכת הבקשה',hlW1:'המלון',hlW2:'ארמון הברון',hlExplore:'לגלות את הסוויטות',hlScroll:'גללו למטה',hzT:'סיור בארמון',rlW1:'המסעדה',rlW2:'ארמון הברון',toTop:'לראש העמוד',cView:'צפייה',hotelNav:'המלון',events:'אירועים',gallery:'גלריה',about:'הסיפור שלנו',bookNow:'להזמנה',menuBtn:'תפריט',
 suPageT:'סוויטות הארמון',suPageS:'בחרו סוויטה והכירו כל פרט לפני ההגעה.',suListT:'בחרו את הסוויטה',suListS:'כל הסוויטות כוללות ארוחת בוקר, אינטרנט ומיזוג. הקישו על סוויטה לתמונות ופרטים.',fAll:'הכול',fFamily:'משפחתי',
 am_jacuzzi:'ג׳קוזי',am_view:'נוף',am_wifi:'אינטרנט מהיר',am_ac:'מיזוג',am_tv:'טלוויזיה חכמה',am_breakfast:'ארוחת בוקר',am_minibar:'מיני בר',am_kitchen:'מטבח',am_majlis:'מג׳לס ערבי',
 suGuests:'אורחים',suUpTo:'עד',suDetails:'פרטים',suBook:'להזמנת הסוויטה',suPrice:'מחיר לפי בקשה',amT:'בכל סוויטה',
 polT:'לפני ההגעה',polIn:'כניסה ויציאה',polInD:'כניסה מהשעה',polOutD:'· יציאה עד',polCancel:'שינויים וביטולים',polCancelD:'ניתן לשנות או לבטל בפנייה מראש. התנאים מאושרים עם ההזמנה.',polKids:'משפחות וילדים',polKidsD:'משפחות מוזמנות. ספרו לנו כמה ילדים ובני כמה כדי שנכין את הסוויטה.',polPay:'תשלום',polPayD:'אמצעי התשלום והמקדמה מאושרים מול צוות ההזמנות.',
 ctaSuT:'הסוויטה שלכם מחכה',ctaSuP:'שלחו בקשה וצוות הארמון יחזור אליכם לאישור.',ctaBackHotel:'על המלון',
 evPageT:'אירועים בארמון',evPageS:'חתונות, אירוסין, פגישות וערבים פרטיים — בפאר ובתשומת הלב של הארמון.',evQuote:'בקשת הצעת מחיר',evTypesT:'מקום לכל אירוע',
 ev1:'חתונות ואירועים',ev1d:'ערב של פעם בחיים בחצר הארמון, בין אורות, מים ומגדלים.',ev2:'אירוסין',ev2d:'מפגשים משפחתיים אלגנטיים ואירוח ראוי להתחלה.',ev3:'פגישות ועסקים',ev3d:'אולמות שקטים ואירוח לפגישות וארוחות עסקיות.',ev4:'ימי הולדת וערבים פרטיים',ev4d:'אנחנו דואגים לפרטים, אתם נהנים.',
 venT:'אולמות וחצרות',ven1:'החצר הפתוחה',ven1d:'תחת השמיים, בין דקלים והנהר המואר.',ven2:'אולם העץ',ven2d:'אולם פנימי עם תקרה מעוטרת ועץ בלבו.',ven3:'טרקלינים פרטיים',ven3d:'למשפחות ולמפגשים קטנים בפרטיות מלאה.',venCap:'קיבולת גמישה לפי האירוע',
 pkT:'חבילות הברון',pkS:'חבילות מוכנות שניתן להתאים.',pk1:'האירוסין המלכותיים',pk1a:'הכנת הישיבה והקישוט',pk1b:'כיבוד ומתוקים',pk1c:'ארוחת ערב לשתי המשפחות',pk2:'ירח דבש בארמון',pk2a:'סוויטה עם ג׳קוזי פרטי',pk2b:'ארוחה רומנטית בחצר',pk2c:'ארוחת בוקר בסוויטה',pk3:'ארוחה עסקית',pk3a:'טרקלין פרטי ושקט',pk3b:'תפריט נבחר',pk3c:'אירוח לאורך כל המפגש',pkAsk:'לבקשת החבילה',
 ctaEvT:'בואו נתכנן את האירוע',ctaEvP:'ספרו לנו את התאריך ומספר האורחים ונשלח הצעה מותאמת.',ctaSeeGal:'לגלריה',
 gaPageT:'גלריית הארמון',gaPageS:'הארמון כפי שהוא, באור ובלילה.',
 abPageT:'סיפור הארמון',abPageS:'ארמון אבן בלב ג׳נין, שנבנה להיות בית של אירוח.',abT:'מאבן, עץ ואור',abP1:'ארמון הברון הוא רעיון פשוט: להרגיש בג׳נין כמו אורח בארמון. מגדלי אבן, חצר שבה מים זורמים בין הדקלים, סוויטות חמות ומסעדה שמאספת את המשפחה סביב שולחן אחד.',abP2:'כל פרט נועד לתת לכם רגע לזכור — מהדלת המגולפת ועד ארוחת בוקר פלסטינית.',
 valT:'במה אנחנו מאמינים',val1:'אירוח קודם לכל',val1d:'מקבלים אתכם כמו אורחים בבית הגדול.',val2:'רוח המקום',val2d:'אבן, עץ ופרטים מהזיכרון הפלסטיני.',val3:'תשומת לב לפרטים',val3d:'מהכנת הסוויטה ועד המנה האחרונה.',
 rvT:'חוות דעת אורחים',rvS:'החוויה שלכם חשובה לנו. שתפו ביקורת בגוגל וקראו מה אורחים כותבים.',rvWrite:'כתבו ביקורת',rvRead:'לביקורות בגוגל',
 faqT:'שאלות נפוצות',q1:'איך מזמינים סוויטה או שולחן?',a1:'הקישו "להזמנה", מלאו פרטים, והבקשה תגיע אלינו בוואטסאפ לאישור.',q2:'מה שעות הכניסה והיציאה?',a2:'כניסה מהשעה',a2b:', יציאה עד',q3:'האם ארוחת בוקר כלולה?',a3:'כן, ארוחת בוקר במסעדה כלולה. אפשר לבקש ארוחת בוקר בסוויטה.',q4:'אפשר להזמין את המסעדה לאירוע פרטי?',a4:'כן — בקשו הצעת מחיר בעמוד האירועים.',q5:'האם המסעדה פתוחה למי שאינו אורח במלון?',a5:'כן, המסעדה פתוחה לכולם ואפשר להזמין שולחן מראש.',q6:'איך מגיעים לארמון?',a6:'בעמוד יצירת הקשר פתחו את המיקום ב־Google Maps או Waze.',
 bkT:'הזמנה בארמון',bkStay:'לינה',bkTable:'שולחן',bkEvent:'אירוע',fName:'שם',fPhone:'טלפון',fIn:'הגעה',fOut:'עזיבה',fSuite:'סוויטה',fAny:'כל סוויטה פנויה',fDate:'תאריך',fTime:'שעה',fType:'סוג האירוע',fGuests:'מספר אורחים',fNotes:'הערות',fErr:'נא למלא שם ומספר טלפון תקין.',bkSend:'שליחה בוואטסאפ',bkNote:'ההזמנה מאושרת רק לאחר תשובת צוות הארמון.',
 waHello:'שלום ארמון הברון, אני מעוניין/ת',waStay:'להזמין לינה',waTable:'להזמין שולחן במסעדה',waEvent:'הצעת מחיר לאירוע',waAsk:'לשאול על ארמון הברון',
 cxCall:'התקשרו או כתבו לנו',cxCallB:'חיוג',cxHours:'שעות פעילות',cxBreakfast:'ארוחת בוקר',cxReception:'קבלה',cxFollow:'עקבו אחרינו',soon:'בקרוב',
 contactText:'נשמח לעזור בהזמנות ובכל שאלה — בטלפון, בוואטסאפ או בארמון.',
 ftAbout:'מלון ומסעדה ברוח של ארמון, בלב ג׳נין.',ftPages:'עמודים',ftVisit:'בקרו אותנו',ftRights:'כל הזכויות שמורות',
 title_suites:'סוויטות',title_events:'אירועים',title_gallery:'גלריה',title_about:'הסיפור שלנו'}
};
