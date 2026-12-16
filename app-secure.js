(() => {
  const translations = {
    'ULTIMATE GYM | إدارة الاشتراكات':'ULTIMATE GYM | Memberships',
    'شعار ULTIMATE GYM':'ULTIMATE GYM logo',
    'سجّل الدخول لعرض بيانات النادي أو اشتراكك التدريبي.':'Sign in to view club information or your training plan.',
    'البريد الإلكتروني':'Email address','كلمة المرور':'Password','تسجيل الدخول':'Sign in',
    'لدي رمز تأكيد البريد':'I have an email verification code','أنشئ كلمة مرور (8 أحرف على الأقل)':'Create a password (at least 8 characters)',
    'إنشاء حساب':'Create account','رمز التأكيد المكوّن من 6 أرقام':'6-digit verification code','تأكيد الرمز':'Verify code',
    'إعادة إرسال رسالة التأكيد':'Resend verification email','أول مرة؟ أنشئ حسابًا':'New here? Create an account',
    'لديك حساب؟ سجّل الدخول':'Already have an account? Sign in','إنشاء حساب جديد':'Create a new account','تأكيد البريد الإلكتروني':'Verify your email',
    'العودة إلى تسجيل الدخول':'Back to sign in','أدخل الرمز المرسل إلى بريدك الإلكتروني.':'Enter the code sent to your email.',
    'مركز إدارة النادي':'Club management center','مساحة المشترك':'Member area','مدير النادي':'Club administrator','إدارة النادي':'Club management',
    'حساب مشترك':'Member account','حساب مجاني':'Free account','تسجيل الخروج':'Sign out','＋ تثبيت التطبيق':'＋ Install app',
    'تابع نشاط النادي وأحدث اشتراكات المشتركين.':'Track club activity and recent member subscriptions.',
    'إجمالي الاشتراكات':'Total subscriptions','اشتراكات هذا الشهر':'Subscriptions this month','متوسط الوزن المسجّل':'Average recorded weight',
    'كغم':'kg','اشتراكات محفوظة في هذا المتصفح':'Subscriptions saved in this browser',
    'اشتراك قديم يحتاج ربطه ببريد صاحبه لنقله إلى قاعدة النادي.':'An old subscription needs its owner’s email to move it to the club database.',
    'نقل الأرشيف السابق':'Import old archive','أحدث الاشتراكات':'Recent subscriptions','آخر الاشتراكات المحفوظة':'Latest saved subscriptions',
    'عرض الأرشيف ←':'View archive ←','فتح الأرشيف':'Open archive','اشتراكاتي':'My subscriptions','اشتراك محفوظ':'subscription saved','اشتراك محفوظة':'subscriptions saved',
    'اشتراكاتك وخططك التدريبية فقط':'Only your subscriptions and training plans','كل اشتراكات النادي التي تديرها.':'All club subscriptions you manage.','لا تظهر هنا إلا اشتراكات حسابك.':'Only subscriptions linked to your account appear here.',
    'اشتراك جديد':'New subscription','أدخل بيانات المشترك والكورس التدريبي لإضافته إلى الأرشيف.':'Enter member details and a training plan to add a subscription to the archive.',
    'بيانات المشترك':'Member information','تُحفظ البيانات مباشرةً في أرشيف النادي':'Details are saved directly to the club archive','تسجيل مشترك':'Register member',
    'بريد تسجيل دخول المشترك':'Member sign-in email','اسم المشترك':'Member name','اسم المدرب':'Trainer name','مثال: أحمد محمد':'Example: Alex Smith','مثال: محمد علي':'Example: Sam Lee',
    'الوزن':'Weight','وزن':'Weight','تاريخ بدء الكورس':'Program start date','نوع الكورس':'Program type','كمال أجسام':'Bodybuilding','رشاقة':'Fitness',
    'عدد أيام الكورس':'Number of training days','يوم واحد':'1 day','يومان':'2 days','3 أيام':'3 days','4 أيام':'4 days','5 أيام':'5 days','6 أيام':'6 days','7 أيام':'7 days',
    'حفظ الاشتراك في الأرشيف':'Save subscription to archive','مسح الحقول':'Clear fields',
    'أدخل بريد المشترك بدقة؛ سيستخدم البريد نفسه لإنشاء حسابه وعرض بياناته فقط.':'Enter the member’s email carefully. They will use it to create an account and view their own details.',
    'أرشيف الاشتراكات':'Subscription archive','كل الاشتراكات المحفوظة في ULTIMATE GYM.':'All subscriptions saved in ULTIMATE GYM.','ابحث عن مشترك':'Search members',
    'ابحث عن مشترك...':'Search members...','المشترك':'Member','تاريخ البدء':'Start date','الكورس':'Program','حذف':'Delete','مزامن عبر حساب ULTIMATE GYM':'Synced through ULTIMATE GYM',
    'حاسبة الاحتياج اليومي':'Daily needs calculator','تقدير السعرات وتوزيع البروتين والكاربوهيدرات والدهون.':'Estimate calories and your protein, carbohydrate, and fat targets.',
    'حساب مجاني:':'Free account:','يمكنك استخدام حاسبة السعرات الآن. لعرض اشتراكك والكورس التدريبي، اطلب من إدارة النادي ربط اشتراك ببريدك الإلكتروني.':'You can use the calorie calculator now. To view a subscription and training plan, ask the club to link one to your email.',
    'بيانات الحساب':'Your details','املأ البيانات واختر نشاطك وهدفك':'Enter your details, activity level, and goal','تقدير يومي':'Daily estimate','الطول':'Height','سم':'cm',
    'العمر (19–78 سنة)':'Age (19–78 years)','سنة':'years','الجنس لحساب المعادلة':'Sex for the calculation','ذكر':'Male','أنثى':'Female',
    'مستوى النشاط الأسبوعي':'Weekly activity level','قليل الحركة — تمارين نادرة':'Sedentary — little exercise','نشاط خفيف — 1 إلى 3 أيام':'Light activity — 1 to 3 days',
    'نشاط متوسط — 3 إلى 5 أيام':'Moderate activity — 3 to 5 days','نشاط عالٍ — 6 إلى 7 أيام':'High activity — 6 to 7 days','نشاط شديد جدًا — تدريب أو عمل بدني مكثف':'Very high — intense training or physical work',
    'الهدف':'Goal','المحافظة على الوزن':'Maintain weight','خسارة وزن — خفض تقديري 15%':'Lose weight — estimated 15% reduction','زيادة الكتلة — زيادة تقديرية 10%':'Build mass — estimated 10% increase',
    'البروتين لكل كغم':'Protein per kg','1.4 غ/كغم':'1.4 g/kg','1.6 غ/كغم':'1.6 g/kg','1.8 غ/كغم':'1.8 g/kg','2.0 غ/كغم':'2.0 g/kg',
    'نسبة الدهون من السعرات':'Fat as a percentage of calories','احسب احتياجي اليومي':'Calculate my daily needs','مسح':'Reset',
    'المعادلة تقديرية للبالغين، ولا تُغني عن استشارة مختص تغذية.':'This estimate is for adults and does not replace advice from a nutrition professional.',
    'النتيجة اليومية':'Daily result','السعرات والمغذيات الكبرى المقدّرة':'Estimated calories and macronutrients','يوميًا':'Daily',
    'أدخل البيانات لعرض السعرات والمغذيات المطلوبة.':'Enter your details to see estimated calorie and nutrient targets.',
    'عداد الخطوات اليومي':'Daily step counter','عدّ تقريبي باستخدام حساس حركة الهاتف':'Estimated count using your phone’s motion sensor',
    'تابع تقدمك نحو هدفك اليومي':'Track your progress toward your daily goal','حساس الحركة':'Motion sensor','من 10,000':'of 10,000','الهدف اليومي':'Daily goal','نسبة تحقيق الهدف اليومي':'Daily goal completion',
    'اليوم':'Today','خطوات اليوم':'Today’s steps','خطوة':'steps','السعرات المحروقة':'Calories burned','السعرات المحروقة تقديريًا':'Estimated calories burned','سعرة حرارية':'calories',
    'الوزن الافتراضي: 70 كغم':'Default weight: 70 kg','وزنك: ':'Your weight: ','تقدير السعرات مؤقتًا على وزن 70 كغم حتى تدخل وزنك.':'Calories are estimated using 70 kg until you enter your weight.',
    'يعمل العداد أثناء بقاء الصفحة مفتوحة؛ يتوقف عند إغلاقها أو انتقالها للخلفية. يُحفظ عدد الخطوات على هذا الجهاز.':'The counter works while this page is open; it pauses when closed or sent to the background. Steps are saved on this device.',
    'ابدأ عد الخطوات':'Start step counter','إيقاف العداد':'Pause counter','تصفير عداد اليوم':'Reset today’s count',
    'أدخل وزنك في الحاسبة لحساب السعرات. يعمل العداد أثناء بقاء الصفحة مفتوحة؛ يتوقف عند إغلاقها أو انتقالها للخلفية.':'Enter your weight in the calculator to estimate calories. The counter works while this page is open; it pauses when you close or background the app.',
    'يُحفظ عدد الخطوات على هذا الجهاز.':'Your step count is saved on this device.',
    'اضغط «ابدأ عد الخطوات» واسمح بالوصول إلى حركة الجهاز.':'Tap “Start step counter” and allow access to device motion.',
    'يتطلب العداد اتصالًا آمنًا عبر HTTPS.':'The counter requires a secure HTTPS connection.',
    'هذا المتصفح لا يدعم حساس حركة الجهاز.':'This browser does not support the device motion sensor.',
    'لم يُسمح بالوصول إلى حساس الحركة. يمكنك تفعيل الإذن من إعدادات المتصفح.':'Motion sensor access was denied. You can enable it in your browser settings.',
    'لم تصل بيانات من حساس الحركة. تأكد من استخدام هاتف يدعم الحساس وافتح التطبيق في المتصفح.':'No motion data was received. Use a phone with a motion sensor and open the app in a supported browser.',
    'العداد يعمل. ضع الهاتف في جيبك وامشِ بشكل طبيعي.':'Counter is running. Put your phone in your pocket and walk normally.',
    ' أدخل وزنك في الحاسبة لتقدير السعرات.':' Enter your weight in the calculator to estimate calories.',
    'العداد متوقف. اضغط «ابدأ عد الخطوات» للمتابعة.':'Counter paused. Tap “Start step counter” to continue.',
    'أُعيد العداد إلى الصفر لليوم الجديد.':'The counter reset for the new day.',
    'تم تصفير عداد الخطوات لهذا اليوم.':'Today’s step count was reset.',
    'أدخل الوزن في حاسبة السعرات لعرض تقدير السعرات المحروقة.':'Enter your weight in the calorie calculator to estimate calories burned.',
    'الإعدادات':'Settings','خصص لغة عرض ULTIMATE GYM وإدارة صلاحيات الأدمن.':'Choose the ULTIMATE GYM display language and manage administrator access.',
    'اللغة':'Language','اختر لغة واجهة التطبيق':'Choose the app language','العربية / English':'Arabic / English','لغة التطبيق':'App language',
    'سيُحفظ اختيارك على هذا الجهاز ويُطبّق على واجهة التطبيق.':'Your choice is saved on this device and applied to the app interface.',
    'إدارة الأدمن':'Administrator management','امنح حسابات موثوقة صلاحيات إدارة النادي.':'Grant trusted accounts permission to manage the club.',
    'الحساب الأساسي فقط':'Primary account only','إضافة أدمن':'Add administrator','يجب أن يكون الحساب مسجّلًا ومؤكد البريد الإلكتروني.':'The account must be registered and have a verified email.',
    'بريد الحساب':'Account email','منح صلاحيات الأدمن':'Grant administrator access',
    'سيتمكن الأدمن من إدارة الاشتراكات وبيانات النادي. إدارة قائمة الأدمن تبقى للحساب الأساسي فقط.':'Administrators can manage subscriptions and club information. Only the primary account can manage the administrator list.',
    'حسابات الأدمن الحالية':'Current administrators','يمكن سحب الصلاحية من أي أدمن آخر.':'You can revoke access from any other administrator.','ستظهر الحسابات هنا.':'Accounts will appear here.',
    'القائمة الرئيسية':'Main menu','الرئيسية':'Home','اشتراكي':'My subscription','حاسبة السعرات':'Calorie calculator',
    'استمر، أنت أقوى':'Keep going, get stronger','كل خطوة صغيرة تصنع فرقًا كبيرًا. خلّينا نحقق أهدافنا اليوم.':'Every small step makes a difference. Let’s reach our goals today.',
    'تم الحفظ في الأرشيف':'Saved to archive','تم حفظ الاشتراك':'Subscription saved','أُضيف المشترك بنجاح إلى أرشيف ULTIMATE GYM.':'The member was added to the ULTIMATE GYM archive.',
    'تمام':'Done','نقل الاشتراكات السابقة':'Import previous subscriptions','أدخل بريد تسجيل الدخول لكل مشترك. ستبقى النسخة المحلية محفوظة بعد النقل.':'Enter each member’s sign-in email. The local copy will remain after import.',
    'لاحقًا':'Later','نقل إلى قاعدة النادي':'Import to club database','تفاصيل الكورس':'Program details','طباعة / حفظ PDF':'Print / Save PDF','إغلاق':'Close',
    'إضافة ULTIMATE GYM إلى هاتفك':'Add ULTIMATE GYM to your phone','افتح القائمة ⋮ في Chrome واختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».':'Open the Chrome menu ⋮ and choose “Install app” or “Add to Home screen”.',
    'افتح الرابط في Safari، اضغط «مشاركة»، ثم «إضافة إلى الشاشة الرئيسية».':'Open the link in Safari, tap “Share”, then “Add to Home Screen”.',
    'يحتاج تثبيت التطبيق إلى فتحه من رابط آمن HTTPS. بعد أول تحميل، يمكنك استخدامه دون اتصال بالإنترنت.':'Install the app from a secure HTTPS link. After the first load, you can use it offline.',
    'حسنًا':'OK','العضلات المستهدفة':'Target muscles','الكورس التدريبي':'Training program','الخطة التدريبية':'Training plan','اسم المدرب:':'Trainer:','نوع الكورس:':'Program type:',
    'تاريخ بدء الكورس:':'Program start date:','تاريخ البدء:':'Start date:','عدد الأيام:':'Number of days:','الوزن:':'Weight:','اسم المشترك:':'Member name:',
    'بريد الدخول':'Sign-in email','تقدير عام للبالغين: السعرات من الوزن والطول والعمر ومستوى النشاط، والبروتين حسب ':'Adult estimate: calories are based on weight, height, age, and activity. Protein is set to ',
    ' غ/كغم، والدهون ':' g/kg, and fat at ','% من السعرات':'% of calories.','سعرة حرارية / يوم':'calories / day','سعرة':'calories','غرام / يوم':'g / day',
    'السعرات اليومية لهدف: ':'Daily calories for goal: ','سعرات المحافظة التقديرية':'Estimated maintenance calories','الأيض أثناء الراحة':'Resting metabolism',
    'البروتين':'Protein','الكاربوهيدرات':'Carbohydrates','الدهون':'Fat','من السعرات':'of calories','خسارة وزن':'Weight loss','زيادة الكتلة':'Muscle gain',
    'السعرات المختارة لا تكفي لنسبة البروتين والدهون المحددة. جرّب خفض أحدهما أو تغيير الهدف.':'The selected calories are too low for these protein and fat targets. Lower one of them or change your goal.',
    'تعذر حفظ الاشتراك. راجع البريد الإلكتروني.':'Could not save the subscription. Check the email address.',
    'حسابك مسجّل، لكن لم يُضف اشتراك لهذا البريد بعد. اطلب من الأدمن حفظ الاشتراك بالبريد نفسه، ثم سجّل الدخول مجددًا.':'Your account is registered, but no subscription is linked to this email yet. Ask an administrator to add one, then sign in again.',
    'تعذّر الاتصال بقاعدة البيانات. تحقق من الإنترنت.':'Could not connect to the database. Check your internet connection.',
    'حدث خطأ غير متوقع. حاول مرة أخرى.':'An unexpected error occurred. Please try again.','وصل هذا البريد إلى حد 8 طلبات إرسال خلال الساعة الأخيرة. حاول لاحقًا.':'This email reached the limit of 8 send requests in the last hour. Try again later.',
    'تعذّر تحميل خدمة الدخول. تحقق من اتصال الإنترنت وإعدادات Supabase.':'Could not load sign-in. Check your internet connection and Supabase settings.',
    'جارٍ تحميل الحسابات…':'Loading accounts…','تعذّر تحميل قائمة الأدمن.':'Could not load the administrator list.','الحساب الأساسي':'Primary account','أدمن':'Administrator','المالك':'Owner',
    'سحب صلاحية الأدمن':'Revoke administrator access','لا توجد حسابات أدمن.':'No administrator accounts.','تعذر قراءة صلاحية الحساب. تأكد من تشغيل إعداد قاعدة البيانات ثم حاول تسجيل الدخول.':'Could not read account permissions. Confirm the database setup is complete and try signing in again.',
    'هذا الحساب لا يملك صلاحية استخدام التطبيق.':'This account does not have permission to use the app.','جارٍ تحميل الحساب…':'Loading account…','جارٍ تسجيل الدخول…':'Signing in…',
    'تعذر تسجيل الدخول. تحقق من البريد وكلمة المرور وتأكيد البريد الإلكتروني.':'Could not sign in. Check your email, password, and email verification.',
    'جارٍ التحقق من حد الإرسال…':'Checking the email send limit…','جارٍ إنشاء الحساب…':'Creating account…','جارٍ تأكيد الرمز…':'Verifying code…',
    'لم يُقبل الرمز. تأكد من إدخاله كما وصل، أو أعد إرسال رسالة تأكيد جديدة.':'The code was not accepted. Check it and try again, or resend the verification email.',
    'أدخل بريدك الإلكتروني أولاً.':'Enter your email address first.','أُعيد إرسال رسالة التأكيد إلى بريدك.':'A new verification email was sent.',
    'أدخل الرمز المرسل إلى بريدك، أو افتح رابط التأكيد في الرسالة.':'Enter the code sent to your email or open the verification link in the message.',
    'تم تسجيل الخروج.':'You have signed out.','تعذر استعادة الجلسة. سجّل الدخول من جديد.':'Could not restore your session. Please sign in again.',
    'تم حفظ الاشتراك في قاعدة النادي':'Subscription saved to the club database','تم حذف الاشتراك':'Subscription deleted','تم نقل الاشتراكات القديمة إلى قاعدة النادي':'Old subscriptions imported to the club database',
    'إضافة الاشتراك متاحة للأدمن فقط.':'Only administrators can add subscriptions.','تم تثبيت ULTIMATE GYM على هاتفك':'ULTIMATE GYM was installed on your phone',
    'الأرشيف فارغ حاليًا.':'The archive is currently empty.','لا توجد اشتراكات مرتبطة بهذا الحساب.':'No subscriptions are linked to this account.',
    'لا توجد نتائج مطابقة للبحث.':'No matching search results.','عرض تفاصيل الخطة':'View plan details','عرض خطتي':'View my plan',
    'تعذر قراءة صلاحية الحساب. تأكد من تشغيل إعداد قاعدة البيانات ثم حاول تسجيل الدخول.':'Could not read account permissions. Confirm the database setup is complete and try signing in again.',
    'أدخل بريدًا صحيحًا لكل اشتراك تريد نقله.':'Enter a valid email for each subscription you want to import.',
    'توقف النقل عند':'Import stopped at','جارٍ نقل الاشتراكات…':'Importing subscriptions…','تم منح صلاحية الأدمن للحساب. سيحصل على صلاحيات النادي عند تسجيل الدخول مجددًا.':'Administrator access granted. The account will receive club permissions on its next sign-in.',
    'تم سحب صلاحية الأدمن.':'Administrator access revoked.','هذا هو الحساب الأساسي وهو أدمن بالفعل.':'This is the primary account and is already an administrator.',
    'سحب صلاحية الأدمن من ':'Revoke administrator access from ','؟ سيعود الحساب إلى صلاحية المشترك.':'? The account will return to member access.',
    'اشتراك':'subscription','أيام':'days','كورس':'program','خطة ':'Plan ','المدرب':'Trainer','البريد:':'Email:','حذف من الأرشيف':'Delete from archive',
    'الأرشيف':'archive',
    'هل تريد حذف هذا الاشتراك نهائيًا؟':'Delete this subscription permanently?','إضافة الاشتراك متاحة للأدمن فقط.':'Only administrators can add subscriptions.',
    'اكتب التمارين والمجموعات والتكرارات':'Enter exercises, sets, and repetitions','مثال: صدر وعضلة ثلاثية':'Example: chest and triceps',
    ' راجع مختصًا لتخصيص الخطة حسب حالتك.':' Consult a professional to tailor the plan to your needs.',
    'الأول':'First','الثاني':'Second','الثالث':'Third','الرابع':'Fourth','الخامس':'Fifth','السادس':'Sixth','السابع':'Seventh',
    'اليوم الأول':'Day 1','اليوم الثاني':'Day 2','اليوم الثالث':'Day 3','اليوم الرابع':'Day 4','اليوم الخامس':'Day 5','اليوم السادس':'Day 6','اليوم السابع':'Day 7',
    'العضلات المستهدفة · اليوم الأول':'Target muscles · Day 1','العضلات المستهدفة · اليوم الثاني':'Target muscles · Day 2','العضلات المستهدفة · اليوم الثالث':'Target muscles · Day 3',
    'العضلات المستهدفة · اليوم الرابع':'Target muscles · Day 4','العضلات المستهدفة · اليوم الخامس':'Target muscles · Day 5','العضلات المستهدفة · اليوم السادس':'Target muscles · Day 6','العضلات المستهدفة · اليوم السابع':'Target muscles · Day 7',
    'خطة الكورس التدريبي':'Training plan','لا توجد نتائج مطابقة للبحث.':'No matching search results.','الحساب الأساسي فقط':'Primary account only',
    'العضلات المستهدفة:':'Target muscles:','الخطة التدريبية:':'Training plan:','المدرب:':'Trainer:','بدء الكورس:':'Program starts:','اليوم ':'Day ',
    'أدخل بريد المشترك بدقة؛ سيستخدم البريد نفسه لإنشاء حسابه وعرض بياناته فقط.':'Enter the member’s email carefully. They will use it to create an account and view their own information.',
    'اللغة العربية':'Arabic','العربية':'Arabic','اللغة الإنجليزية':'English','English':'English'
  };
  let currentLanguage = 'ar';
  try { currentLanguage = localStorage.getItem('ultimate-gym-language-v1') === 'en' ? 'en' : 'ar'; } catch (_) {}
  const forwardTranslations = new Map(Object.entries(translations));
  const forwardReplacements = [...forwardTranslations.entries()].filter(([source]) => source.length > 3).sort((a, b) => b[0].length - a[0].length);
  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();
  function localize(value) {
    let result = String(value == null ? '' : value);
    if (currentLanguage === 'ar') return result;
    if (forwardTranslations.has(result)) return forwardTranslations.get(result);
    for (const [source, target] of forwardReplacements) result = result.split(source).join(target);
    return result;
  }
  function applyLanguage(root) {
    const target = root || document.body;
    if (!target) return;
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
    document.title = localize('ULTIMATE GYM | إدارة الاشتراكات');
    const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (!originalText.has(node)) originalText.set(node, node.nodeValue);
      const original = originalText.get(node);
      const trimmed = original.trim();
      if (!trimmed) continue;
      const leading = original.slice(0, original.indexOf(trimmed));
      const trailing = original.slice(original.indexOf(trimmed) + trimmed.length);
      const translated = currentLanguage === 'en' ? localize(trimmed) : trimmed;
      const result = leading + translated + trailing;
      if (node.nodeValue !== result) node.nodeValue = result;
    }
    const elements = target.nodeType === Node.ELEMENT_NODE ? [target, ...target.querySelectorAll('*')] : [...document.querySelectorAll('body *')];
    elements.forEach(element => ['placeholder','aria-label','title','alt'].forEach(attribute => {
      if (element.hasAttribute(attribute)) {
        let saved = originalAttributes.get(element);
        if (!saved) { saved = new Map(); originalAttributes.set(element, saved); }
        if (!saved.has(attribute)) saved.set(attribute, element.getAttribute(attribute));
        const value = saved.get(attribute);
        const translated = currentLanguage === 'en' ? localize(value) : value;
        if (element.getAttribute(attribute) !== translated) element.setAttribute(attribute, translated);
      }
    }));
    const languageSelect = document.querySelector('#languageSelect');
    if (languageSelect && languageSelect.value !== currentLanguage) languageSelect.value = currentLanguage;
    const today = document.querySelector('#todayLabel');
    if (today && today.dataset.language !== currentLanguage) {
      today.innerHTML = '<b>' + new Intl.DateTimeFormat(currentLanguage === 'ar' ? 'ar-IQ' : 'en-US', { weekday:'long', day:'numeric', month:'long', year:'numeric' }).format(new Date()) + '</b>';
      today.dataset.language = currentLanguage;
    }
  }
  const $ = selector => document.querySelector(selector);
  const setText = (selector, value) => {
    const element = $(selector);
    if (element) element.textContent = value;
  };
  const config = window.ULTIMATE_GYM_SUPABASE;
  const authScreen = $('#authScreen');
  const appShell = $('#appShell');
  const authMessage = $('#authMessage');
  const modal = $('#savedModal');
  const form = $('#memberForm');
  let members = [];
  let activePlanId = null;
  let currentUser = null;
  let currentRole = null;
  let isOwner = false;
  let hasMembership = false;
  applyLanguage();
  const languageObserver = new MutationObserver(records => {
    const changed = records.some(record => record.type === 'childList' || record.type === 'characterData');
    if (changed) applyLanguage();
  });
  languageObserver.observe(document.body, { childList:true, characterData:true, subtree:true });
  const LEGACY_KEY = 'ultimate-gym-subscriptions-v1';
  const LEGACY_IMPORTED_KEY = 'ultimate-gym-subscriptions-v1-imported';

  if (!window.supabase || !window.supabase.createClient || !config || !config.url || !config.publishableKey) {
    authMessage.textContent = 'تعذّر تحميل خدمة الدخول. تحقق من اتصال الإنترنت وإعدادات Supabase.';
    authMessage.classList.add('auth-error');
    return;
  }

  const client = window.supabase.createClient(config.url, config.publishableKey);
  const now = new Date();
  const pad = value => String(value).padStart(2, '0');
  const todayISO = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
  const dayNames = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع'];
  const STEP_STORAGE_PREFIX = 'ultimate-gym-steps-v1:';
  let stepState = { date:'', steps:0 };
  let stepCounterRunning = false;
  let stepStatusMessage = 'يعمل العداد أثناء بقاء الصفحة مفتوحة؛ يتوقف عند إغلاقها أو انتقالها للخلفية. يُحفظ عدد الخطوات على هذا الجهاز.';
  let previousMotionMagnitude = 0;
  let lastAcceptedStepAt = 0;
  let motionEventSeen = false;
  let motionTimeout = null;
  const localDateKey = date => date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
  const stepStorageKey = () => STEP_STORAGE_PREFIX + (currentUser && currentUser.id || 'device');
  function saveStepState() {
    try { localStorage.setItem(stepStorageKey(), JSON.stringify(stepState)); } catch (_) {}
  }
  function updateStepCounterUI() {
    if (!$('#stepCount')) return;
    const locale = currentLanguage === 'ar' ? 'ar-IQ' : 'en-US';
    const number = value => new Intl.NumberFormat(locale).format(Math.max(0, Math.round(value)));
    const enteredWeight = Number($('#calcWeight').value);
    const hasEnteredWeight = Number.isFinite(enteredWeight) && enteredWeight >= 30 && enteredWeight <= 300;
    const weight = hasEnteredWeight ? enteredWeight : 70;
    const calories = Math.round(stepState.steps * weight * 0.0005);
    const progress = Math.min(100, stepState.steps / 10000 * 100);
    setText('#stepCount', number(stepState.steps));
    setText('#stepCalories', number(calories));
    setText('#stepCaloriesBasis', hasEnteredWeight ? 'وزنك: ' + number(weight) + ' كغم' : 'الوزن الافتراضي: 70 كغم');
    setText('#stepProgressText', number(progress) + '%');
    const ring = $('#stepRing');
    if (ring) ring.style.setProperty('--progress', progress + '%');
    const progressBar = $('#stepProgressBar');
    if (progressBar) progressBar.style.width = progress + '%';
    const progressTrack = $('#stepProgressTrack');
    if (progressTrack) progressTrack.setAttribute('aria-valuenow', String(Math.round(progress)));
    const formattedDate = new Intl.DateTimeFormat(locale, { day:'numeric', month:'short' }).format(new Date());
    setText('#stepDateLabel', 'اليوم: ' + formattedDate);
    setText('#stepCounterStatus', stepStatusMessage);
    const button = $('#toggleStepCounter');
    if (button) button.textContent = stepCounterRunning ? 'إيقاف العداد' : 'ابدأ عد الخطوات';
  }
  function loadStepState() {
    const today = localDateKey(new Date());
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(stepStorageKey()) || 'null'); } catch (_) {}
    stepState = saved && saved.date === today && Number.isFinite(Number(saved.steps))
      ? { date:today, steps:Math.max(0, Math.floor(Number(saved.steps))) }
      : { date:today, steps:0 };
    saveStepState();
    updateStepCounterUI();
  }
  function ensureStepDay() {
    const today = localDateKey(new Date());
    if (stepState.date === today) return;
    stepState = { date:today, steps:0 };
    stepStatusMessage = 'أُعيد العداد إلى الصفر لليوم الجديد.';
    saveStepState();
    updateStepCounterUI();
  }
  function handleDeviceMotion(event) {
    if (!stepCounterRunning) return;
    ensureStepDay();
    let magnitude = NaN;
    const acceleration = event.acceleration;
    if (acceleration && Number.isFinite(acceleration.x) && Number.isFinite(acceleration.y) && Number.isFinite(acceleration.z)) {
      magnitude = Math.hypot(acceleration.x, acceleration.y, acceleration.z);
    }
    if (!Number.isFinite(magnitude) || magnitude < 0.1) {
      const gravity = event.accelerationIncludingGravity;
      if (gravity && Number.isFinite(gravity.x) && Number.isFinite(gravity.y) && Number.isFinite(gravity.z)) {
        magnitude = Math.abs(Math.hypot(gravity.x, gravity.y, gravity.z) - 9.81);
      }
    }
    if (!Number.isFinite(magnitude)) return;
    motionEventSeen = true;
    const crossedStepThreshold = magnitude >= 1.25 && previousMotionMagnitude < 1.25;
    previousMotionMagnitude = magnitude;
    const timestamp = Date.now();
    if (!crossedStepThreshold || timestamp - lastAcceptedStepAt < 300) return;
    lastAcceptedStepAt = timestamp;
    stepState.steps += 1;
    saveStepState();
    updateStepCounterUI();
  }
  function stopStepCounter(message) {
    if (stepCounterRunning) window.removeEventListener('devicemotion', handleDeviceMotion, false);
    stepCounterRunning = false;
    if (motionTimeout) { clearTimeout(motionTimeout); motionTimeout = null; }
    if (message) stepStatusMessage = message;
    updateStepCounterUI();
  }
  async function toggleStepCounter() {
    if (stepCounterRunning) {
      stopStepCounter('العداد متوقف. اضغط «ابدأ عد الخطوات» للمتابعة.');
      return;
    }
    ensureStepDay();
    if (!window.isSecureContext && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
      stepStatusMessage = 'يتطلب العداد اتصالًا آمنًا عبر HTTPS.';
      updateStepCounterUI();
      return;
    }
    if (!window.DeviceMotionEvent) {
      stepStatusMessage = 'هذا المتصفح لا يدعم حساس حركة الجهاز.';
      updateStepCounterUI();
      return;
    }
    try {
      if (typeof window.DeviceMotionEvent.requestPermission === 'function') {
        const permission = await window.DeviceMotionEvent.requestPermission();
        if (permission !== 'granted') {
          stepStatusMessage = 'لم يُسمح بالوصول إلى حساس الحركة. يمكنك تفعيل الإذن من إعدادات المتصفح.';
          updateStepCounterUI();
          return;
        }
      }
      previousMotionMagnitude = 0;
      lastAcceptedStepAt = 0;
      motionEventSeen = false;
      stepCounterRunning = true;
      stepStatusMessage = 'العداد يعمل. ضع الهاتف في جيبك وامشِ بشكل طبيعي.';
      window.addEventListener('devicemotion', handleDeviceMotion, false);
      updateStepCounterUI();
      motionTimeout = setTimeout(() => {
        if (stepCounterRunning && !motionEventSeen) {
          stopStepCounter('لم تصل بيانات من حساس الحركة. تأكد من استخدام هاتف يدعم الحساس وافتح التطبيق في المتصفح.');
        }
      }, 3500);
    } catch (_) {
      stepStatusMessage = 'لم يُسمح بالوصول إلى حساس الحركة. يمكنك تفعيل الإذن من إعدادات المتصفح.';
      updateStepCounterUI();
    }
  }
  function resetStepCounter() {
    stepState = { date:localDateKey(new Date()), steps:0 };
    stepStatusMessage = 'تم تصفير عداد الخطوات لهذا اليوم.';
    saveStepState();
    updateStepCounterUI();
  }
  $('#startDate').value = todayISO;
  $('#startDate').max = '2100-12-31';
  $('#todayLabel').innerHTML = '<b>' + new Intl.DateTimeFormat(currentLanguage === 'ar' ? 'ar-IQ' : 'en-US', { weekday:'long', day:'numeric', month:'long', year:'numeric' }).format(now) + '</b>';
  $('#todayLabel').dataset.language = currentLanguage;

  const fmtDate = value => {
    if (!value) return '—';
    const parts = String(value).slice(0, 10).split('-');
    if (!parts[2] || !parts[1] || !parts[0]) return '—';
    return currentLanguage === 'ar' ? parts[2] + '/' + parts[1] + '/' + parts[0] : parts[1] + '/' + parts[2] + '/' + parts[0];
  };
  const escapeHtml = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  }[ch]));
  function pendingLegacy() {
    try {
      const legacy = JSON.parse(localStorage.getItem(LEGACY_KEY) || '[]');
      const imported = new Set(JSON.parse(localStorage.getItem(LEGACY_IMPORTED_KEY) || '[]').map(String));
      if (!Array.isArray(legacy)) return [];
      return legacy.map((entry, index) => Object.assign({}, entry, { _legacyKey:String(entry.id || 'legacy-' + index) }))
        .filter(entry => !imported.has(entry._legacyKey));
    } catch (_) { return []; }
  }
  function updateLegacyNotice() {
    const pending = pendingLegacy();
    const notice = $('#legacyNotice');
    if (notice) notice.hidden = currentRole !== 'admin' || pending.length === 0;
    setText('#legacyCount', String(pending.length));
  }
  const initials = name => (String(name || '').trim().split(/\s+/).slice(0, 2).map(word => word[0] || '').join('') || '؟');
  const normalizeMember = row => ({
    id: String(row.id),
    contactEmail: row.contact_email || '',
    name: row.name || '',
    trainerName: row.trainer_name || '',
    weight: Number(row.weight),
    startDate: row.start_date,
    courseType: row.course_type || '',
    targetMuscles: row.target_muscles || '',
    planDayCount: Number(row.plan_day_count) || 1,
    dayPlans: Array.isArray(row.day_plans) ? row.day_plans : [],
    course: row.course || '',
    savedAt: row.saved_at || ''
  });
  const databaseMessage = error => {
    const message = String(error && error.message || '');
    if (message.includes('duplicate key') && message.includes('contact_email')) return 'تعذر حفظ الاشتراك. راجع البريد الإلكتروني.';
    if (message.includes('لا يوجد اشتراك مرتبط بهذا البريد')) return 'حسابك مسجّل، لكن لم يُضف اشتراك لهذا البريد بعد. اطلب من الأدمن حفظ الاشتراك بالبريد نفسه، ثم سجّل الدخول مجددًا.';
    if (message.includes('Failed to fetch')) return 'تعذّر الاتصال بقاعدة البيانات. تحقق من الإنترنت.';
    return message || 'حدث خطأ غير متوقع. حاول مرة أخرى.';
  };
  async function reserveEmailSend(email) {
    const result = await client.rpc('reserve_ultimate_gym_email_send', { target_email:String(email || '').trim().toLowerCase() });
    if (result.error) {
      if (result.error.code === 'PGRST202' && String(result.error.message || '').includes('reserve_ultimate_gym_email_send')) return;
      throw new Error(databaseMessage(result.error));
    }
    if (result.data !== true) throw new Error('وصل هذا البريد إلى حد 8 طلبات إرسال خلال الساعة الأخيرة. حاول لاحقًا.');
  }
  const setAuthMessage = (message, isError) => {
    if (!authMessage) return;
    authMessage.textContent = message;
    authMessage.classList.toggle('auth-error', Boolean(isError));
  };
  function showAuth(message) {
    stopStepCounter();
    currentUser = null;
    currentRole = null;
    isOwner = false;
    hasMembership = false;
    members = [];
    appShell.hidden = true;
    authScreen.hidden = false;
    setAuthMessage(message || '', Boolean(message));
  }
  function applyRole() {
    const isAdmin = currentRole === 'admin';
    document.querySelectorAll('.admin-only').forEach(node => { node.hidden = !isAdmin; });
    document.querySelectorAll('.owner-only').forEach(node => { node.hidden = !isOwner; });
    document.querySelectorAll('.subscription-only').forEach(node => { node.hidden = !isAdmin && !hasMembership; });
    appShell.classList.toggle('calculator-only', !isAdmin && !hasMembership);
    const membershipNotice = $('#membershipPendingNotice');
    if (membershipNotice) membershipNotice.hidden = isAdmin || hasMembership;
    setText('#profileTitle', isAdmin ? 'مدير النادي' : hasMembership ? 'حساب مشترك' : 'حساب مجاني');
    setText('#profileEmail', currentUser && currentUser.email || 'ULTIMATE GYM');
    const eyebrow = $('#topbarEyebrow');
    if (eyebrow) eyebrow.innerHTML = '<span class="live"></span>' + (isAdmin ? 'مركز إدارة النادي' : 'مساحة المشترك');
    setText('#dashboardView .card-title', isAdmin ? 'أحدث الاشتراكات' : 'اشتراكاتي');
    setText('#dashboardView .card-sub', isAdmin ? 'آخر الاشتراكات المحفوظة' : 'اشتراكاتك وخططك التدريبية فقط');
    setText('#archiveView h1', isAdmin ? 'أرشيف الاشتراكات' : 'اشتراكاتي');
    setText('#archiveView .hero p', isAdmin ? 'كل اشتراكات النادي التي تديرها.' : 'لا تظهر هنا إلا اشتراكات حسابك.');
    const archiveDeleteHeading = $('#archiveView .archive-row.header span:last-child');
    if (archiveDeleteHeading) archiveDeleteHeading.hidden = !isAdmin;
  }
  function setAdminMessage(message, isError) {
    const node = $('#adminManagementMessage');
    if (!node) return;
    node.textContent = message;
    node.classList.toggle('auth-error', Boolean(isError));
  }
  async function loadAdminAccounts() {
    if (!isOwner) return;
    const list = $('#adminList');
    if (!list) return;
    list.innerHTML = '<div class="empty">جارٍ تحميل الحسابات…</div>';
    const result = await client.from('profiles').select('id,email,created_at').eq('role', 'admin').order('created_at', { ascending:true });
    if (result.error) {
      list.innerHTML = '<div class="empty">تعذّر تحميل قائمة الأدمن.</div>';
      setAdminMessage(databaseMessage(result.error), true);
      return;
    }
    const accounts = result.data || [];
    list.innerHTML = accounts.length ? accounts.map(account => {
      const isSelf = currentUser && account.id === currentUser.id;
      return '<div class="admin-account"><div><strong>' + escapeHtml(account.email) +
        '</strong><small>' + (isSelf ? 'الحساب الأساسي' : 'أدمن') + '</small></div>' +
        (isSelf ? '<span class="mini-tag">المالك</span>' : '<button class="secondary revoke-admin" type="button" data-email="' +
          escapeHtml(account.email) + '">سحب صلاحية الأدمن</button>') + '</div>';
    }).join('') : '<div class="empty">لا توجد حسابات أدمن.</div>';
  }
  async function loadAccount(user) {
    const profileResult = await client.from('profiles').select('role').eq('id', user.id).single();
    if (profileResult.error || !profileResult.data) {
      throw new Error('تعذر قراءة صلاحية الحساب. تأكد من تشغيل إعداد قاعدة البيانات ثم حاول تسجيل الدخول.');
    }
    const role = profileResult.data.role;
    if (role === 'member') {
      const claim = await client.rpc('claim_ultimate_gym_membership');
      if (claim.error && !String(claim.error.message || '').includes('لا يوجد اشتراك مرتبط بهذا البريد')) {
        throw new Error(databaseMessage(claim.error));
      }
    } else if (role !== 'admin') {
      throw new Error('هذا الحساب لا يملك صلاحية استخدام التطبيق.');
    }
    const result = await client.from('members').select('*').order('saved_at', { ascending:false });
    if (result.error) throw new Error(databaseMessage(result.error));
    currentUser = user;
    currentRole = role;
    hasMembership = role === 'admin' || Boolean(result.data && result.data.length);
    loadStepState();
    isOwner = false;
    if (role === 'admin') {
      try {
        const ownerResult = await client.rpc('is_ultimate_gym_owner');
        isOwner = !ownerResult.error && ownerResult.data === true;
      } catch (_) { isOwner = false; }
    }
    members = (result.data || []).map(normalizeMember);
    applyRole();
    authScreen.hidden = true;
    appShell.hidden = false;
    render();
    updateLegacyNotice();
    setView(role === 'admin' || hasMembership ? 'dashboard' : 'nutrition');
  }
  async function acceptSession(user) {
    try {
      setAuthMessage('جارٍ تحميل الحساب…');
      await loadAccount(user);
      setAuthMessage('');
    } catch (error) {
      try { await client.auth.signOut(); } catch (_) {}
      showAuth(databaseMessage(error));
    }
  }

  let signUpMode = false;
  let verifyMode = false;
  function setAuthMode(signUp) {
    signUpMode = signUp;
    verifyMode = false;
    $('#loginForm').hidden = signUp;
    $('#signupForm').hidden = !signUp;
    $('#verifyForm').hidden = true;
    $('#openVerifyForm').hidden = signUp;
    $('#authModeSwitch').textContent = signUp ? 'لديك حساب؟ سجّل الدخول' : 'أول مرة؟ أنشئ حسابًا';
    $('#authTitle').textContent = signUp ? 'إنشاء حساب جديد' : 'ULTIMATE GYM';
    setAuthMessage('', false);
  }
  $('#authModeSwitch').addEventListener('click', () => verifyMode ? setAuthMode(false) : setAuthMode(!signUpMode));
  $('#openVerifyForm').addEventListener('click', () => {
    signUpMode = false;
    verifyMode = true;
    $('#loginForm').hidden = true;
    $('#signupForm').hidden = true;
    $('#verifyForm').hidden = false;
    $('#openVerifyForm').hidden = true;
    $('#verifyEmail').value = $('#loginEmail').value.trim();
    $('#verifyToken').value = '';
    $('#authTitle').textContent = 'تأكيد البريد الإلكتروني';
    $('#authModeSwitch').textContent = 'العودة إلى تسجيل الدخول';
    setAuthMessage('أدخل الرمز المرسل إلى بريدك الإلكتروني.', false);
  });
  $('#loginForm').addEventListener('submit', async event => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    const data = new FormData(event.currentTarget);
    const button = event.currentTarget.querySelector('button[type="submit"]');
    button.disabled = true;
    setAuthMessage('جارٍ تسجيل الدخول…', false);
    const result = await client.auth.signInWithPassword({
      email: String(data.get('email')).trim().toLowerCase(),
      password: String(data.get('password'))
    });
    button.disabled = false;
    if (result.error) {
      setAuthMessage('تعذر تسجيل الدخول. تحقق من البريد وكلمة المرور وتأكيد البريد الإلكتروني.', true);
      return;
    }
    await acceptSession(result.data.user);
  });
  $('#signupForm').addEventListener('submit', async event => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    const data = new FormData(event.currentTarget);
    const email = String(data.get('email')).trim().toLowerCase();
    const button = event.currentTarget.querySelector('button[type="submit"]');
    button.disabled = true;
    setAuthMessage('جارٍ التحقق من حد الإرسال…', false);
    try {
      await reserveEmailSend(email);
    } catch (error) {
      button.disabled = false;
      setAuthMessage(databaseMessage(error), true);
      return;
    }
    setAuthMessage('جارٍ إنشاء الحساب…', false);
    const result = await client.auth.signUp({
      email:email,
      password: String(data.get('password')),
      options: { emailRedirectTo: location.origin + location.pathname }
    });
    button.disabled = false;
    if (result.error) {
      setAuthMessage(databaseMessage(result.error), true);
      return;
    }
    if (result.data.session && result.data.user) {
      await acceptSession(result.data.user);
    } else {
      signUpMode = false;
      verifyMode = true;
      $('#loginForm').hidden = true;
      $('#signupForm').hidden = true;
      $('#verifyForm').hidden = false;
      $('#openVerifyForm').hidden = true;
      $('#verifyEmail').value = email;
      $('#authTitle').textContent = 'تأكيد البريد الإلكتروني';
      $('#authModeSwitch').textContent = 'العودة إلى تسجيل الدخول';
      setAuthMessage('أدخل الرمز المرسل إلى بريدك، أو افتح رابط التأكيد في الرسالة.', false);
    }
  });
  $('#verifyForm').addEventListener('submit', async event => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    const data = new FormData(event.currentTarget);
    const button = event.currentTarget.querySelector('button[type="submit"]');
    button.disabled = true;
    setAuthMessage('جارٍ تأكيد الرمز…', false);
    const result = await client.auth.verifyOtp({
      email:String(data.get('email')).trim().toLowerCase(),
      token:String(data.get('token')).trim(),
      type:'email'
    });
    button.disabled = false;
    if (result.error) {
      setAuthMessage('لم يُقبل الرمز. تأكد من إدخاله كما وصل، أو أعد إرسال رسالة تأكيد جديدة.', true);
      return;
    }
    verifyMode = false;
    await acceptSession(result.data.user);
  });
  $('#resendVerification').addEventListener('click', async () => {
    const email = $('#verifyEmail').value.trim().toLowerCase();
    if (!email) { setAuthMessage('أدخل بريدك الإلكتروني أولاً.', true); return; }
    const button = $('#resendVerification');
    button.disabled = true;
    try {
      await reserveEmailSend(email);
      const result = await client.auth.resend({
        type:'signup',
        email:email,
        options:{ emailRedirectTo:location.origin + location.pathname }
      });
      if (result.error) { setAuthMessage(databaseMessage(result.error), true); return; }
      setAuthMessage('أُعيد إرسال رسالة التأكيد إلى بريدك.', false);
    } catch (error) {
      setAuthMessage(databaseMessage(error), true);
    } finally {
      button.disabled = false;
    }
  });
  $('#signOutBtn').addEventListener('click', async () => {
    await client.auth.signOut();
    showAuth('تم تسجيل الخروج.');
  });
  client.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_OUT' || (!session && currentUser)) showAuth('');
  });

  function buildDayInputs() {
    const count = Math.max(1, Math.min(7, Number($('#planDayCount').value) || 3));
    const previous = [...$('#dayPlans').querySelectorAll('.day-plan-field')].map(card => ({
      muscles: card.querySelector('[name="dayMuscles"]') && card.querySelector('[name="dayMuscles"]').value || '',
      plan: card.querySelector('[name="dayPlan"]') && card.querySelector('[name="dayPlan"]').value || ''
    }));
    $('#dayPlans').innerHTML = Array.from({ length:count }, (_, index) =>
      '<div class="day-plan-field">' +
      '<label for="dayMuscles' + (index + 1) + '">العضلات المستهدفة · اليوم ' + dayNames[index] + '</label>' +
      '<input class="day-muscles-input" id="dayMuscles' + (index + 1) + '" name="dayMuscles" required maxlength="120" placeholder="مثال: صدر وعضلة ثلاثية" value="' + escapeHtml(previous[index] && previous[index].muscles || '') + '" />' +
      '<label class="plan-label" for="dayPlan' + (index + 1) + '">الكورس التدريبي · اليوم ' + dayNames[index] + '</label>' +
      '<textarea id="dayPlan' + (index + 1) + '" name="dayPlan" required maxlength="700" placeholder="اكتب التمارين والمجموعات والتكرارات">' + escapeHtml(previous[index] && previous[index].plan || '') + '</textarea></div>'
    ).join('');
  }
  function courseSummary(entry) {
    const count = Array.isArray(entry.dayPlans) ? entry.dayPlans.length : Number(entry.planDayCount) || 0;
    return (entry.courseType || 'كورس') + ' · ' + count + ' أيام';
  }
  function planDetailsHtml(entry) {
    const plans = Array.isArray(entry.dayPlans) ? entry.dayPlans : [];
    const info = '<div class="plan-info"><div><span>اسم المدرب</span>' + escapeHtml(entry.trainerName || '—') +
      '</div><div><span>نوع الكورس</span>' + escapeHtml(entry.courseType || '—') +
      '</div><div><span>تاريخ البدء</span>' + fmtDate(entry.startDate) + '</div></div>';
    const days = plans.length ? plans.map((item, index) =>
      '<div class="plan-day"><strong>' + escapeHtml(item.day || 'اليوم ' + (dayNames[index] || index + 1)) +
      '</strong><div class="day-muscles-detail"><span>العضلات المستهدفة</span>' +
      escapeHtml(item.muscles || entry.targetMuscles || '—') + '</div><p>' +
      escapeHtml(item.plan || '—') + '</p></div>'
    ).join('') : '<div class="plan-day"><strong>الكورس التدريبي</strong><p>' + escapeHtml(entry.course || '—') + '</p></div>';
    return info + days;
  }
  function openPlan(id) {
    const entry = members.find(item => item.id === id);
    if (!entry) return;
    activePlanId = id;
    $('#planModalTitle').textContent = 'خطة ' + entry.name;
    $('#planDetails').innerHTML = planDetailsHtml(entry);
    $('#planModal').classList.add('show');
  }
  async function printPlan(id) {
    const entry = members.find(item => item.id === id);
    if (!entry) return;
    const plans = Array.isArray(entry.dayPlans) ? entry.dayPlans : [];
    const pagePlans = plans.length ? plans : [{ day:'الكورس التدريبي', muscles:entry.targetMuscles || '—', plan:entry.course || '—' }];
    const memberInfo = '<section class="pdf-member"><div><span>اسم المشترك:</span><strong>' + escapeHtml(entry.name) +
      '</strong></div><div><span>اسم المدرب:</span><strong>' + escapeHtml(entry.trainerName || '—') +
      '</strong></div><div><span>الوزن:</span><strong>' + escapeHtml(entry.weight) +
      ' كغم</strong></div><div><span>تاريخ بدء الكورس:</span><strong>' + fmtDate(entry.startDate) +
      '</strong></div><div><span>نوع الكورس:</span><strong>' + escapeHtml(entry.courseType || '—') +
      '</strong></div><div><span>عدد الأيام:</span><strong>' + (plans.length || entry.planDayCount || '—') + '</strong></div></section>';
    const pages = pagePlans.map((day, index) =>
      '<article class="pdf-page"><img class="pdf-watermark" src="ultimate-gym-logo-header.png" alt="" />' +
      '<header class="pdf-page-header"><img src="ultimate-gym-logo-header.png" alt="شعار ULTIMATE GYM" />' +
      '<div class="pdf-page-title"><strong>ULTIMATE GYM</strong><span>خطة الكورس التدريبي</span></div>' +
      '<span class="pdf-page-count">' + (index + 1) + ' / ' + pagePlans.length + '</span></header>' +
      (index === 0 ? memberInfo : '') + '<section class="pdf-day"><h2>' +
      escapeHtml(day.day || 'اليوم ' + (dayNames[index] || index + 1)) +
      '</h2><p><strong>العضلات المستهدفة:</strong> ' + escapeHtml(day.muscles || entry.targetMuscles || '—') +
      '</p><p><strong>الخطة التدريبية:</strong></p><p>' + escapeHtml(day.plan || '—') +
      '</p></section></article>'
    ).join('');
    $('#pdfSheet').innerHTML = pages;
    applyLanguage($('#pdfSheet'));
    await Promise.all([...$('#pdfSheet').querySelectorAll('img')].map(img => img.decode ? img.decode().catch(() => {}) : Promise.resolve()));
    const originalTitle = document.title;
    document.title = 'ULTIMATE GYM - ' + entry.name;
    window.addEventListener('afterprint', () => { document.title = originalTitle; }, { once:true });
    window.print();
  }
  function render() {
    setText('#totalCount', String(members.length));
    const month = todayISO.slice(0, 7);
    setText('#monthCount', String(members.filter(entry => entry.startDate && entry.startDate.startsWith(month)).length));
    const weights = members.map(entry => Number(entry.weight)).filter(Number.isFinite);
    const avgWeight = $('#avgWeight');
    if (avgWeight) avgWeight.innerHTML = weights.length ?
      (weights.reduce((sum, value) => sum + value, 0) / weights.length).toFixed(1) + '<small>كغم</small>' :
      '—<small>كغم</small>';
    setText('#archiveFootCount', members.length + ' اشتراك محفوظ');
    const recent = members.slice(0, 5);
    $('#recentList').innerHTML = recent.length ? recent.map(entry =>
      '<div class="archive-item"><div><div class="member-name"><span class="member-avatar">' +
      escapeHtml(initials(entry.name)) + '</span>' + escapeHtml(entry.name) + '</div><div class="member-meta">بدء الكورس: ' +
      fmtDate(entry.startDate) + ' <span class="weight-pill">' + escapeHtml(entry.weight) +
      ' كغم</span><div class="member-trainer">المدرب: ' + escapeHtml(entry.trainerName || '—') +
      '</div></div><div class="member-course">' + escapeHtml(courseSummary(entry)) +
      '</div></div><button class="plan-link" type="button" data-plan="' + escapeHtml(entry.id) + '">عرض خطتي</button></div>'
    ).join('') : '<div class="empty"><div class="empty-icon">▤</div>لا توجد اشتراكات مرتبطة بهذا الحساب.</div>';
    const query = $('#searchInput').value.trim().toLocaleLowerCase('ar');
    const visible = members.filter(entry =>
      (entry.name + ' ' + entry.trainerName + ' ' + entry.course + ' ' + entry.courseType + ' ' + entry.targetMuscles + ' ' +
      (entry.dayPlans || []).map(day => (day.day || '') + ' ' + (day.muscles || '') + ' ' + (day.plan || '')).join(' '))
      .toLocaleLowerCase('ar').includes(query)
    );
    $('#archiveRows').innerHTML = visible.length ? visible.map(entry =>
      '<div class="archive-row"><div class="archive-member-cell"><span class="member-name"><span class="member-avatar">' +
      escapeHtml(initials(entry.name)) + '</span>' + escapeHtml(entry.name) +
      '</span><small class="member-trainer">' +
      (currentRole === 'admin' ? 'البريد: ' + escapeHtml(entry.contactEmail) + ' · ' : '') +
      'المدرب: ' + escapeHtml(entry.trainerName || '—') + '</small></div><span>' +
      escapeHtml(entry.weight) + ' كغم</span><span>' + fmtDate(entry.startDate) +
      '</span><span class="archive-course-cell"><span class="archive-course" title="' +
      escapeHtml(courseSummary(entry)) + '">' + escapeHtml(courseSummary(entry)) +
      '</span><button class="plan-link" type="button" data-plan="' + escapeHtml(entry.id) +
      '">عرض تفاصيل الخطة</button></span>' +
      (currentRole === 'admin' ? '<button class="delete-btn" data-delete="' + escapeHtml(entry.id) +
      '" aria-label="حذف ' + escapeHtml(entry.name) + '" title="حذف من الأرشيف">×</button>' : '') + '</div>'
    ).join('') : '<div class="empty">' + (members.length ? 'لا توجد نتائج مطابقة للبحث.' : 'الأرشيف فارغ حاليًا.') + '</div>';
    setText('#archiveCountLabel', members.length + ' اشتراك');
  }
  function showToast(message) {
    $('#toastText').textContent = message;
    $('#toast').classList.add('show');
    setTimeout(() => $('#toast').classList.remove('show'), 2600);
  }
  function setView(view) {
    if (currentRole !== 'admin' && !hasMembership && view !== 'nutrition' && view !== 'settings') view = 'nutrition';
    if (view === 'new' && currentRole !== 'admin') view = 'dashboard';
    if (view === 'admins') view = isOwner ? 'settings' : 'dashboard';
    const dashboard = view === 'dashboard';
    const archive = view === 'archive';
    const newSubscription = view === 'new';
    const nutrition = view === 'nutrition';
    const settings = view === 'settings';
    $('#dashboardView').style.display = dashboard ? '' : 'none';
    $('#archiveView').style.display = archive ? 'block' : 'none';
    $('#newSubscriptionView').style.display = newSubscription ? 'block' : 'none';
    $('#nutritionView').style.display = nutrition ? 'block' : 'none';
    $('#settingsView').style.display = settings ? 'block' : 'none';
    document.querySelectorAll('.nav button').forEach(button => button.classList.toggle('active', button.dataset.view === view));
    window.scrollTo({ top:0, behavior:'smooth' });
    if (newSubscription) setTimeout(() => $('#memberName').focus({ preventScroll:true }), 0);
    if (nutrition) setTimeout(() => $('#calcWeight').focus({ preventScroll:true }), 0);
    if (settings && isOwner) { setAdminMessage('', false); loadAdminAccounts(); }
    applyLanguage();
  }
  document.querySelectorAll('.nav button').forEach(button => button.addEventListener('click', () => setView(button.dataset.view)));
  $('#languageSelect').addEventListener('change', event => {
    currentLanguage = event.currentTarget.value === 'en' ? 'en' : 'ar';
    try { localStorage.setItem('ultimate-gym-language-v1', currentLanguage); } catch (_) {}
    applyLanguage();
    updateStepCounterUI();
    if (currentUser) {
      render();
      if (activePlanId && $('#planModal').classList.contains('show')) openPlan(activePlanId);
      const nutritionForm = $('#nutritionForm');
      if (nutritionForm.checkValidity() && $('#nutritionOutput .calorie-target')) nutritionForm.requestSubmit();
    }
  });
  $('#openArchive').addEventListener('click', () => setView('archive'));
  $('#openArchive2').addEventListener('click', () => setView('archive'));
  $('#backDashboard').addEventListener('click', () => setView('new'));
  $('#searchInput').addEventListener('input', render);
  $('#grantAdminForm').addEventListener('submit', async event => {
    event.preventDefault();
    const adminForm = event.currentTarget;
    if (!isOwner || !adminForm.reportValidity()) return;
    const data = new FormData(adminForm);
    const email = String(data.get('email') || '').trim().toLowerCase();
    if (currentUser && email === String(currentUser.email || '').toLowerCase()) {
      setAdminMessage('هذا هو الحساب الأساسي وهو أدمن بالفعل.', true);
      return;
    }
    const button = adminForm.querySelector('button[type="submit"]');
    button.disabled = true;
    setAdminMessage('جارٍ منح صلاحية الأدمن…', false);
    try {
      const result = await client.rpc('set_ultimate_gym_admin', { target_email:email, make_admin:true });
      if (result.error) {
        setAdminMessage(databaseMessage(result.error), true);
      } else {
        setAdminMessage('تم منح صلاحية الأدمن للحساب. سيحصل على صلاحيات النادي عند تسجيل الدخول مجددًا.', false);
        adminForm.reset();
        await loadAdminAccounts();
      }
    } catch (error) {
      setAdminMessage(databaseMessage(error), true);
    } finally {
      button.disabled = false;
    }
  });
  $('#adminList').addEventListener('click', async event => {
    const button = event.target.closest('[data-email]');
    if (!button || !isOwner) return;
    const email = button.dataset.email;
    if (!window.confirm(localize('سحب صلاحية الأدمن من ' + email + '؟ سيعود الحساب إلى صلاحية المشترك.'))) return;
    button.disabled = true;
    setAdminMessage('جارٍ سحب صلاحية الأدمن…', false);
    try {
      const result = await client.rpc('set_ultimate_gym_admin', { target_email:email, make_admin:false });
      if (result.error) {
        setAdminMessage(databaseMessage(result.error), true);
      } else {
        setAdminMessage('تم سحب صلاحية الأدمن.', false);
        await loadAdminAccounts();
      }
    } catch (error) {
      setAdminMessage(databaseMessage(error), true);
    }
  });

  $('#nutritionForm').addEventListener('submit', event => {
    event.preventDefault();
    const nutritionForm = event.currentTarget;
    if (!nutritionForm.reportValidity()) return;
    const data = new FormData(nutritionForm);
    const weight = Number(data.get('weight'));
    const height = Number(data.get('height'));
    const age = Number(data.get('age'));
    const sexAdjustment = data.get('sex') === 'male' ? 5 : -161;
    const activity = Number(data.get('activity'));
    const bmr = 10 * weight + 6.25 * height - 5 * age + sexAdjustment;
    const maintenance = Math.round(bmr * activity);
    const goal = data.get('goal');
    const goalFactor = goal === 'loss' ? 0.85 : goal === 'gain' ? 1.10 : 1;
    const calories = Math.round(maintenance * goalFactor / 10) * 10;
    const proteinFactor = Number(data.get('proteinFactor'));
    const proteinGrams = Math.round(weight * proteinFactor);
    const fatPercent = Number(data.get('fatPercent'));
    const fatCalories = Math.round(calories * fatPercent / 100);
    const remainingCalories = calories - (proteinGrams * 4) - fatCalories;
    if (remainingCalories < 0) {
      $('#nutritionOutput').innerHTML = '<div class="nutrition-error">السعرات المختارة لا تكفي لنسبة البروتين والدهون المحددة. جرّب خفض أحدهما أو تغيير الهدف.</div>';
      return;
    }
    const carbsGrams = Math.round(remainingCalories / 4);
    const goalLabel = goal === 'loss' ? 'خسارة وزن' : goal === 'gain' ? 'زيادة الكتلة' : 'المحافظة على الوزن';
    const fmt = value => new Intl.NumberFormat(currentLanguage === 'ar' ? 'ar-IQ' : 'en-US').format(Math.round(value));
    const proteinShare = Math.round(proteinGrams * 4 / calories * 100);
    const carbsShare = Math.round(carbsGrams * 4 / calories * 100);
    const fatGrams = Math.round(fatCalories / 9);
    $('#nutritionOutput').innerHTML =
      '<div class="calorie-target"><div><span>السعرات اليومية لهدف: ' + goalLabel + '</span><strong>' +
      fmt(calories) + '</strong><small>سعرة حرارية / يوم</small></div><span class="mini-tag">' + goalLabel +
      '</span></div><div class="energy-details"><div class="energy-detail"><span>سعرات المحافظة التقديرية</span><strong>' +
      fmt(maintenance) + ' سعرة</strong></div><div class="energy-detail"><span>الأيض أثناء الراحة</span><strong>' +
      fmt(bmr) + ' سعرة</strong></div></div><div class="macro-grid"><div class="macro-card"><span>البروتين</span><strong>' +
      fmt(proteinGrams) + '</strong><small>غرام / يوم</small><em>' + proteinShare +
      '% من السعرات</em></div><div class="macro-card"><span>الكاربوهيدرات</span><strong>' + fmt(carbsGrams) +
      '</strong><small>غرام / يوم</small><em>' + carbsShare + '% من السعرات</em></div><div class="macro-card"><span>الدهون</span><strong>' +
      fmt(fatGrams) + '</strong><small>غرام / يوم</small><em>' + fatPercent +
      '% من السعرات</em></div></div><p class="nutrition-note">تقدير عام للبالغين: السعرات من الوزن والطول والعمر ومستوى النشاط، والبروتين حسب ' +
      proteinFactor + ' غ/كغم، والدهون ' + fatPercent + '% من السعرات. راجع مختصًا لتخصيص الخطة حسب حالتك.</p>';
  });
  $('#nutritionForm').addEventListener('reset', () => setTimeout(() => {
    $('#nutritionOutput').innerHTML = '<div class="empty"><div class="empty-icon">⌁</div>أدخل البيانات لعرض السعرات والمغذيات المطلوبة.</div>';
  }, 0));
  $('#nutritionForm').addEventListener('reset', () => setTimeout(updateStepCounterUI, 0));
  $('#calcWeight').addEventListener('input', updateStepCounterUI);
  $('#toggleStepCounter').addEventListener('click', toggleStepCounter);
  $('#resetSteps').addEventListener('click', resetStepCounter);
  document.addEventListener('visibilitychange', () => {
    ensureStepDay();
    if (document.hidden && stepCounterRunning) stopStepCounter('العداد متوقف. اضغط «ابدأ عد الخطوات» للمتابعة.');
  });
  window.addEventListener('focus', ensureStepDay);
  setInterval(ensureStepDay, 30000);
  $('#planDayCount').addEventListener('change', buildDayInputs);
  buildDayInputs();

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (currentRole !== 'admin') { showToast('إضافة الاشتراك متاحة للأدمن فقط.'); return; }
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const dayCount = Number(data.get('planDayCount'));
    const courseType = String(data.get('courseType'));
    const musclesByDay = data.getAll('dayMuscles');
    const dayPlans = data.getAll('dayPlan').map((plan, index) => ({
      day:'اليوم ' + dayNames[index],
      muscles:String(musclesByDay[index] || '').trim(),
      plan:String(plan).trim()
    }));
    const record = {
      contact_email:String(data.get('contactEmail')).trim().toLowerCase(),
      name:String(data.get('name')).trim(),
      trainer_name:String(data.get('trainerName') || '').trim(),
      weight:Number(data.get('weight')),
      start_date:String(data.get('startDate')),
      course_type:courseType,
      target_muscles:dayPlans.map(day => day.day + ': ' + day.muscles).join('، '),
      plan_day_count:dayCount,
      day_plans:dayPlans,
      course:courseType + ' · ' + dayCount + ' أيام',
      saved_at:todayISO
    };
    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    const result = await client.from('members').insert(record).select('*').single();
    submitButton.disabled = false;
    if (result.error) { showToast(databaseMessage(result.error)); return; }
    const entry = normalizeMember(result.data);
    members.unshift(entry);
    render();
    $('#receipt').innerHTML =
      '<div class="receipt-line"><span>اسم المشترك</span><b>' + escapeHtml(entry.name) +
      '</b></div><div class="receipt-line"><span>بريد الدخول</span><b>' + escapeHtml(entry.contactEmail) +
      '</b></div><div class="receipt-line"><span>اسم المدرب</span><b>' + escapeHtml(entry.trainerName || '—') +
      '</b></div><div class="receipt-line"><span>الوزن</span><b>' + escapeHtml(entry.weight) +
      ' كغم</b></div><div class="receipt-line"><span>تاريخ البدء</span><b>' + fmtDate(entry.startDate) +
      '</b></div><div class="receipt-line"><span>نوع الكورس</span><b>' + escapeHtml(entry.courseType) +
      '</b></div>' + entry.dayPlans.map(day =>
        '<div class="plan-day"><strong>' + escapeHtml(day.day) +
        '</strong><div class="day-muscles-detail"><span>العضلات المستهدفة</span>' +
        escapeHtml(day.muscles) + '</div><p>' + escapeHtml(day.plan) + '</p></div>'
      ).join('');
    modal.classList.add('show');
    form.reset();
  });
  $('#closeModal').addEventListener('click', () => { modal.classList.remove('show'); showToast('تم حفظ الاشتراك في قاعدة النادي'); });
  modal.addEventListener('click', event => { if (event.target === modal) modal.classList.remove('show'); });
  $('#closePlanModal').addEventListener('click', () => $('#planModal').classList.remove('show'));
  $('#planModal').addEventListener('click', event => { if (event.target === $('#planModal')) $('#planModal').classList.remove('show'); });
  $('#printPlan').addEventListener('click', () => { if (activePlanId) printPlan(activePlanId); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      modal.classList.remove('show');
      $('#planModal').classList.remove('show');
      $('#installModal').classList.remove('show');
    }
  });

  const installBtn = $('#installApp');
  const installModal = $('#installModal');
  let deferredInstallPrompt = null;
  if (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true) installBtn.hidden = true;
  window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); deferredInstallPrompt = event; installBtn.hidden = false; });
  installBtn.addEventListener('click', async () => {
    if (!deferredInstallPrompt) { installModal.classList.add('show'); return; }
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    if (choice.outcome === 'accepted') installBtn.hidden = true;
  });
  window.addEventListener('appinstalled', () => { installBtn.hidden = true; showToast('تم تثبيت ULTIMATE GYM على هاتفك'); });
  $('#closeInstallModal').addEventListener('click', () => installModal.classList.remove('show'));
  installModal.addEventListener('click', event => { if (event.target === installModal) installModal.classList.remove('show'); });

  $('#archiveRows').addEventListener('click', async event => {
    const planButton = event.target.closest('[data-plan]');
    if (planButton) { openPlan(planButton.dataset.plan); return; }
    const deleteButton = event.target.closest('[data-delete]');
    if (!deleteButton || currentRole !== 'admin') return;
    if (!window.confirm(localize('هل تريد حذف هذا الاشتراك نهائيًا؟'))) return;
    const result = await client.from('members').delete().eq('id', deleteButton.dataset.delete);
    if (result.error) { showToast(databaseMessage(result.error)); return; }
    members = members.filter(entry => entry.id !== deleteButton.dataset.delete);
    render();
    showToast('تم حذف الاشتراك');
  });
  $('#openLegacyMigration').addEventListener('click', () => {
    if (currentRole !== 'admin') return;
    const pending = pendingLegacy();
    if (!pending.length) { updateLegacyNotice(); return; }
    $('#legacyRows').innerHTML = pending.map((entry, index) =>
      '<div class="legacy-row"><div><strong>' + escapeHtml(entry.name || 'مشترك قديم') +
      '</strong><small>' + escapeHtml(entry.startDate || '—') + ' · ' + escapeHtml(entry.weight || '—') +
      ' كغم</small></div><label>بريد الدخول<input class="legacy-email" data-index="' + index + '" type="email" required maxlength="254" dir="ltr" value="' +
      escapeHtml(entry.contactEmail || entry.email || '') + '" placeholder="name@example.com" /></label></div>'
    ).join('');
    $('#legacyMessage').textContent = '';
    $('#legacyModal').classList.add('show');
  });
  $('#closeLegacyModal').addEventListener('click', () => $('#legacyModal').classList.remove('show'));
  $('#legacyModal').addEventListener('click', event => { if (event.target === $('#legacyModal')) $('#legacyModal').classList.remove('show'); });
  $('#migrateLegacyButton').addEventListener('click', async () => {
    if (currentRole !== 'admin') return;
    const pending = pendingLegacy();
    const inputs = [...$('#legacyRows').querySelectorAll('.legacy-email')];
    if (!pending.length) { $('#legacyModal').classList.remove('show'); updateLegacyNotice(); return; }
    if (inputs.length !== pending.length || inputs.some(input => !input.reportValidity())) {
      $('#legacyMessage').textContent = 'أدخل بريدًا صحيحًا لكل اشتراك تريد نقله.';
      return;
    }
    const button = $('#migrateLegacyButton');
    button.disabled = true;
    $('#legacyMessage').textContent = 'جارٍ نقل الاشتراكات…';
    let imported = new Set();
    try { imported = new Set(JSON.parse(localStorage.getItem(LEGACY_IMPORTED_KEY) || '[]').map(String)); } catch (_) {}
    for (let index = 0; index < pending.length; index++) {
      const old = pending[index];
      const plans = Array.isArray(old.dayPlans) ? old.dayPlans : [];
      const type = old.courseType === 'رشاقة' ? 'رشاقة' : 'كمال أجسام';
      const record = {
        contact_email:inputs[index].value.trim().toLowerCase(),
        name:String(old.name || 'مشترك').trim(),
        trainer_name:String(old.trainerName || '').trim(),
        weight:Number(old.weight) || 1,
        start_date:String(old.startDate || todayISO),
        course_type:type,
        target_muscles:String(old.targetMuscles || plans.map(plan => (plan.day || '') + ': ' + (plan.muscles || '')).join('، ')),
        plan_day_count:Math.max(1, Math.min(7, Number(old.planDayCount) || plans.length || 1)),
        day_plans:plans.map((plan, planIndex) => ({
          day:String(plan.day || 'اليوم ' + (dayNames[planIndex] || planIndex + 1)),
          muscles:String(plan.muscles || ''),
          plan:String(plan.plan || '')
        })),
        course:String(old.course || type + ' · ' + (plans.length || 1) + ' أيام'),
        saved_at:String(old.savedAt || todayISO)
      };
      const result = await client.from('members').insert(record);
      if (result.error) {
        $('#legacyMessage').textContent = 'توقف النقل عند «' + String(old.name || 'مشترك') + '»: ' + databaseMessage(result.error);
        button.disabled = false;
        return;
      }
      imported.add(old._legacyKey);
      try { localStorage.setItem(LEGACY_IMPORTED_KEY, JSON.stringify([...imported])); } catch (_) {}
    }
    const result = await client.from('members').select('*').order('saved_at', { ascending:false });
    button.disabled = false;
    if (result.error) {
      $('#legacyMessage').textContent = databaseMessage(result.error);
      return;
    }
    members = (result.data || []).map(normalizeMember);
    render();
    updateLegacyNotice();
    $('#legacyModal').classList.remove('show');
    showToast('تم نقل الاشتراكات القديمة إلى قاعدة النادي');
  });
  form.addEventListener('reset', () => setTimeout(() => {
    $('#startDate').value = todayISO;
    $('#planDayCount').value = '3';
    buildDayInputs();
  }, 0));

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
  client.auth.getSession().then(result => {
    if (result.error) { showAuth('تعذر استعادة الجلسة. سجّل الدخول من جديد.'); return; }
    if (result.data.session && result.data.session.user) acceptSession(result.data.session.user);
    else showAuth('');
  });
})();

