# ACCEPTANCE_CRITERIA — معیارهای پذیرش وب‌سایت پاژن خودرو

| مشخصه | مقدار |
|---|---|
| Version | 1.0 |
| Date | 2026-12-29 |
| Status | Approved — QA-D01…QA-D20 |
| Phase | WordPress-Ready Static HTML / Multi-Page |
| Target | docs/ACCEPTANCE_CRITERIA.md |
| Test execution | NOT RUN — هیچ آزمون اجرایی در این مرحله انجام نشده است |

## 1. هدف، محدوده و مراجع

این سند معیار پذیرش قابل اندازه‌گیری برای کامپوننت، قالب صفحه و تحویل کامل فاز اول و نیز Gate جداگانه انتشار عمومی است. تأیید سند به معنی تأیید کیفیت سورس، مجوز انتشار، نصب ابزار یا شروع پیاده‌سازی نیست.

مراجع الزام‌آور: PROJECT_CONTEXT.md، PROJECT_SCOPE.md، PRD-v1.0.md، HOMEPAGE_SPEC-v1.1.md، USER_JOURNEY.md، SITEMAP.md، SEO_REQUIREMENTS.md، ARCHITECTURE.md، FRONTEND_STANDARDS.md (نسخه مصوب 1.0 با نام فایل FRONTEND_STANDARDS (1).md در منابع پروژه)، COMPONENTS.md و PAGE_SPECIFICATIONS.md. COMPETITOR_ANALYSIS.md مرجع پیشینه تحلیل است. Homepage v1.1 بر نسخه قدیمی مقدم است. سند حاضر نیازمندی جدید محصول ایجاد نمی‌کند و معیارهای قبلی را حذف یا جایگزین نمی‌کند. در تعارض، تصمیم مصوب جدیدتر و سند تخصصی حوزه ملاک‌اند؛ تعارض حل‌نشده باید پیش از اجرا به مالک محصول ارجاع شود.

فاز اول: HTML5، Tailwind CSS v4، Vanilla JS ES Modules، Vite و Git؛ خروجی HTML استاتیک مستقل از سرور برنامه. ۹ قالب P0 و ۵ قالب P1 همگی لازم برای تحویل کامل. وردپرس Custom Theme هدف فاز دوم است، نه الزام اجرای فعلی. Backend، API، Database، CMS، پرداخت، رزرو، فرم واقعی، جستجو، مقایسه، نمایندگی، صفحات مستقل SEO برند/تیپ/فیلتر، نقشه Embed، گالری ۳۶۰ و Lightbox پیشرفته خارج محدوده فعلی‌اند. Search فاز دوم؛ قابلیت‌های اختیاری فقط با تأیید.

## 2. Decision Register

| ID | تصمیم مصوب | وضعیت |
|---|---|---|
| QA-D01 | پذیرش سه‌سطحی Component / Page / Release | Approved |
| QA-D02 | شناسه یکتای آزمون و ردیابی به مستندات مصوب | Approved |
| QA-D03 | پذیرش کامل هر ۱۴ قالب P0/P1 | Approved |
| QA-D04 | طبقه‌بندی شدت S0…S4 | Approved |
| QA-D05 | صفر باگ باز Blocker و Critical؛ کنترل Major | Approved |
| QA-D06 | شش Release Gate | Approved |
| QA-D07 | شش عرض و مرز Breakpointها؛ landscape و zoom | Approved |
| QA-D08 | Chrome، Firefox، Edge، Safari و موبایل | Approved |
| QA-D09 | هدف WCAG 2.2 AA همراه تست دستی | Approved |
| QA-D10 | حفظ اهداف و بودجه مصوب عملکرد | Approved |
| QA-D11 | حداقل سه اجرای Lighthouse موبایل و گزارش میانه | Approved |
| QA-D12 | Technical SEO Gate تمام قالب‌ها و URLهای انتشار | Approved |
| QA-D13 | Progressive Enhancement و آزمون بدون JS | Approved |
| QA-D14 | امنیت فرم نمایشی؛ هیچ ارسال یا ذخیره | Approved |
| QA-D15 | منع انتشار اطلاعات ساختگی | Approved |
| QA-D16 | Regression پس از تغییر اجزای مشترک | Approved |
| QA-D17 | WordPress readiness بدون اجرای WordPress | Approved |
| QA-D18 | ثبت نتیجه و شواهد قابل بازبینی | Approved |
| QA-D19 | عدم نصب ابزار جدید بدون تأیید | Approved |
| QA-D20 | تفکیک تحویل قالب و مجوز انتشار | Approved |

تأیید صریح تمام تصمیمات: 2026-12-29.

## 3. مدل پذیرش و قرارداد QA

- Component: قرارداد ورودی، variant/state، رفتار، fallback، دسترسی و خروجی مستقل.
- Page: تمام کامپوننت‌های مصرفی، یکپارچگی داده، مقصد CTA، سند صفحه، SEO و مسیر کاربر.
- Release: همه قالب‌ها، همه URLهای هدف، Build، محیط، محتوای واقعی و Gate مرتبط. قبولی سطح پایین برای سطح بالا لازم است ولی کافی نیست.
- P0 ضروری انتشار؛ P1 مهم و الزامی برای تحویل کامل مصوب؛ P2 deferred؛ P3 اختیاری. شدت باگ مستقل از Priority است. شناسه AC-01…20 در این سند دسته هستند؛ شناسه آزمون جدید QA-xx-yy است و با HOMEPAGE_SPEC:AC-xx اشتباه نشود.
- برای هر آزمون و هر URL/state/browser موردنیاز، نتیجه جدا ثبت شود؛ مثلاً QA-05-02 / PG-02 / filter-combined / Safari. تکرار آزمون پس از اصلاح با Build جدید ثبت شود.
- همه آزمون‌ها در سند NOT RUN هستند. برای شروع تست به Build، داده واقعی/fixture تأییدشده، URL inventory، مرورگر و شرایط تکرارپذیر نیاز است.
- شواهد fixture با برچسب آزمایشی فقط برای تحویل قالب؛ داده یا تصاویر فرضی نباید به Production برسند. فیلدهای فرم فقط با داده مصنوعی تست شوند.

| Status | تعریف |
|---|---|
| PASS | نتیجه واقعی مطابق expected؛ شواهد موجود |
| FAIL | اختلاف مستند با معیار |
| BLOCKED | پیش‌شرط یا محیط مانع اجراست |
| NOT RUN | اجرا نشده |
| N/A | واقعاً نامرتبط؛ دلیل، دامنه و تأیید مسئول QA ثبت شود؛ نه راه فرار از معیار ناموفق |

## 4. محیط و پوشش تست

- تست اصلی روی خروجی Production Build و preview/میزبان آزمایشی، نه فقط dev server. ثبت commit، نسخه Node/npm/Vite/Tailwind، lockfile، Build time، base path، URL، تاریخ، browser/OS/device، viewport، JS mode، cache/network، ابزار و نسخه.
- از fixture دارای چند برند، بدنه و پیشرانه، تک‌برند/تک‌مدل، عناوین بلند، تصویر غایب یا اختیاری، اطلاعات ناقص، قیمت واقعی/استعلام، وضعیت عرضه و همه وضعیت‌های فروش استفاده شود. داده نمونه فقط محیط محافظت‌شده.
- همه ۱۴ قالب با نمونه نماینده و حالات خاص؛ crawl تمام URLهای انتشار و بررسی محتوای تک‌تک خودروها، طرح‌ها و خبرها؛ نمونه‌برداری عملکرد جایگزین بررسی محتوا نیست.
- سناریوها: ورود مستقیم، refresh، Back/Forward، کلیک/لمس/کیبورد، JS فعال/خاموش/خطادار، خطای تصویر، حالت خالی، URL نامعتبر، متن طولانی و چند instance.
- تست‌های واقعی فقط با ابزار موجود یا ابزار مورد تأیید. استفاده از DevTools، HTML validator، crawl/HTTP inspector، Lighthouse، screen reader و JSON-LD validator در صورت دسترسی؛ ابزار خودکار مکمل دستی است. نصب ESLint/Prettier یا پکیج تست و تغییر CI نیازمند تأیید مستقل.

### 4.1 Responsive matrix

| حالت | Viewport CSS px | آزمون |
|---|---|---|
| Small mobile | 320×568 | reflow، ناوبری، sticky |
| Mobile | 375×667 | لمس و CTA |
| Design reference mobile | 390×844 | Figma reference و safe-area |
| Tablet | 768×1024 | layout و navigation |
| Laptop | 1024×768 | برش محتوا و breakpoint |
| Desktop | 1440×900 | layout و hierarchy |

علاوه بر این، نقاط 640، 768، 1024، 1280، 1536 و یک پیکسل پایین/بالای هر مرز (با حفظ breakpointهای rem پیش‌فرض)، landscape، zoom 200%، reflow 320 CSS px و متن طولانی. هیچ overflow افقی ناخواسته؛ جدول عریض فقط در محفظه دسترس‌پذیر و با کنترل معنا.

### 4.2 Browser matrix

| Browser | محیط لازم |
|---|---|
| Chrome | Windows/macOS حسب دسترسی، Android واقعی |
| Firefox | Desktop |
| Edge | Desktop |
| Safari | macOS، iOS Safari واقعی |

نسخه پایدار جاری و قبلی در صورت دسترسی؛ نسخه‌های دقیق هدف همچنان نیازمند تأیید مطابق FE-D12. DevTools جای دستگاه واقعی را کامل نمی‌گیرد. محیط غایب BLOCKED، نه PASS؛ ثبت محدودیت، پیگیری پوشش و تصمیم مسئول پذیرش.

## 5. کاتالوگ معیارهای مشترک (AC-01…AC-20)

تمام دسته‌ها کنترل P0 هستند؛ اولویت آزمون‌های وابسته به قابلیت از PRD/صفحه ارث می‌برد. هر ردیف روش آزمون، نتیجه موردانتظار و شاهد دارد؛ پیش‌شرط مشترک بخش 4 و هر داده لازم در سناریو ذکر می‌شود.

| دسته / Test ID | روش آزمون | نتیجه موردانتظار | مرجع / شاهد |
|---|---|---|---|
| AC-01 / QA-01-01 Scope | مقایسه inventory و diff با Page Registry | ۱۴ قالب با ۹ P0 و ۵ P1؛ قابلیت خارج Scope و مسیر اضافی صفر | PRD §4، PS §4؛ inventory |
| QA-01-02 | بررسی package/lockfile و تغییرات Git | پکیج، معماری، طراحی یا قابلیت خارج تایید افزوده نشده؛ ADR تصمیم مهم | ARCH-D09/10/12، FE-D15؛ diff |
| AC-02 / QA-02-01 Build | اجرای npm run build و preview از نسخه مشخص؛ باز کردن تمام entryها | Build موفق؛ HTML خروجی همه قالب‌ها و assetها حاضر؛ بدون SPA fallback یا خطای asset | FE-AC-01، ARCH §17؛ log/HTTP |
| QA-02-02 | بازبینی partialها و markup خروجی | Head/Header/Footer و اجزای مشترک منبع واحد Build-time دارند، include حل شده؛ بدون fetch/iframe runtime برای HTML اصلی | FE-AC-03، CMP-QA-01/02؛ review |
| QA-02-03 | بررسی dist و اجرا روی میزبان استاتیک | بدون نیاز به PHP، API، CDN Tailwind؛ dist تولیدی دستی ویرایش نشده؛ nested route و refresh صحیح | ARCH §4/17، SM-05؛ log/HTTP |
| AC-03 / QA-03-01 HTML | validator روی HTML خروجی همه قالب‌ها و URLهای هدف | doctype، UTF-8، lang=fa، dir=rtl، viewport بدون محدودیت zoom، یک H1 و main، ID یکتا و بدون خطای ساختاری | FE-AC-02، NFR-01؛ validator |
| QA-03-02 | بررسی headings، landmarks، table/dl/time و لینک/دکمه | H2/H3 منطقی، caption/th/scope، datetime معتبر، href واقعی، type دکمه، بدون nested interactive | FE §4؛ DOM |
| AC-04 / QA-04-01 CSS | بازبینی main.css، theme.css، فایل‌ها و CSS Build | Tailwind v4 محلی، @theme و توکن مصوب، Utility First، logical utilities، کلاس کامل و source detection صحیح؛ بدون CDN یا CSS اضافی غیرضروری | FE-D02/03/05؛ diff/CSS |
| QA-04-02 | جستجوی کلاس پویا، inline و !important و بررسی همه stateها | بدون کلاس ناقص Build، تکرار استایل و تغییر هویت بصری تأییدنشده؛ استثنا با دلیل | FE §5/6؛ review |
| AC-05 / QA-05-01 JS | devtools و بازبینی modules؛ بارگذاری صفحه بدون عنصر و چند instance | Console error محصول صفر؛ init ایمن و مستقل، data-* hooks، بدون listener تکراری یا inline handler غیرضروری | FE §7؛ log/review |
| QA-05-02 | فیلتر brand/body/powertrain تک‌محور و ترکیبی، query معتبر/نامعتبر، reset، count و Back/Forward | AND و تک‌انتخابی، نتیجه و URL هماهنگ؛ پارامتر نامعتبر نادیده؛ Reset به فهرست پایه | FR-04، CMP-QA-08، SM-06؛ screen/video |
| QA-05-03 | JS خاموش سپس failure یک ماژول؛ تست همه قالب‌ها | محتوا، مشخصات، کارت، لینک و ناوبری پایه قابل استفاده؛ کنترل غیرعملی گمراه‌کننده نباشد | NFR-02، FE-AC-04؛ HTML/browser |
| QA-05-04 | Hero و Showcase و Gallery با تک/چند آیتم؛ کیبورد | H1 ثابت؛ بدون autoplay؛ کنترل تک‌آیتم حذف؛ داده Showcase همگام؛ fallback محتوا | CMP-D07…09؛ video/DOM |
| AC-06 / QA-06-01 Components | اجرای Registry بخش 6 روی هر variant و state | تمام قراردادها و CMP-QA-01…14 پاس، alias بدون duplication | COMPONENTS §5/12؛ component report |
| QA-06-02 | تغییر طول/تعداد داده و تست مصرف‌کنندگان | بدون overflow، ID تکراری، داده ساختگی یا drift؛ همه مصرف‌کنندگان regression | CMP-QA-02/03/07؛ video/review |
| AC-07 / QA-07-01 Pages | اجرای تک‌تک AC-PG در بخش 7، به‌علاوه ACهای Homepage و Journey | تمام criteria و حالت‌های هر ۱۴ قالب پاس؛ P1 حذف نشده | PS §5؛ page report |
| QA-07-02 | مسیرهای UJ-01…06 با ورود مستقیم و CTA | مقصد صحیح، بدون بن‌بست و انتقال PII؛ تماس واقعی جایگزین فرم دمو | UJ-AC-01…13؛ video |
| AC-08 / QA-08-01 Responsive | ماتریس بخش 4.1 و متن/تصویر بلند | بدون overflow ناخواسته؛ layout قابل استفاده و جدول با scroll کنترل‌شده؛ تصویر بی‌اعوجاج | FE-AC-06؛ screenshots |
| QA-08-02 | mobile sticky CTA و menu در safe-area، landscape و zoom | فقط Homepage موبایل؛ دو CTA، عدم پوشش محتوا/focus/modal؛ دسکتاپ بدون sticky CTA پایینی | FR-24، HP-10؛ video |
| AC-09 / QA-09-01 RTL | بررسی ترتیب DOM و فوکوس و متن mixed | فارسی RTL و telephone/VIN/URL و واحدها خوانا، bdi/dir مناسب؛ تاریخ machine-readable | FE §9؛ screenshots/DOM |
| AC-10 / QA-10-01 A11y | Tab/Shift+Tab، Enter/Space، Arrow، Home/End و Escape در کنترل‌های مربوط | skip link، focus visible، ترتیب منطقی؛ modal trap صحیح، بازگشت focus و عدم تعامل پس‌زمینه؛ بدون trap ناخواسته | WCAG هدف، FE §10؛ video |
| QA-10-02 | تست screen reader، label، error و live region، نقش/نام/وضعیت | accessible name صحیح، aria-current/expanded مناسب، خطا مرتبط، محتوای پنهان focus ندارد؛ رنگ تنها نشانگر نیست | FE-AC-07؛ manual log |
| QA-10-03 | اندازه‌گیری contrast، target، reflow/zoom و reduced motion | متن عادی ≥4.5:1، متن بزرگ ≥3:1 و اجزای ضروری مشمول ≥3:1؛ target ترجیحاً 44×44 و حداقل 24×24 CSS px با استثناهای WCAG؛ 200% خوانا و 320 reflow؛ کاهش حرکت | FE §9/10/13؛ report |
| AC-11 / QA-11-01 SEO | crawl تمام URLها، raw HTML و OG preview | title/description اختصاصی، H1، OG متناسب، لینک HTML، breadcrumb صحیح جز Home/404؛ مقصد هدف orphan یا broken ندارد | SEO-AC-01…03/09/16؛ crawl |
| QA-11-02 | بررسی canonical و robots meta/XML sitemap روی host نهایی | canonical مطلق معتبر و هماهنگ، فقط 200 canonical indexable در sitemap؛ Inquiry تمام queryها noindex و خارج sitemap؛ filter canonical پایه و خارج sitemap | SEO-AC-04…07؛ HTTP/XML |
| QA-11-03 | درخواست URL ناموجود/نامعتبر، slash/host و redirect | HTTP 404 واقعی (نه 200 و نه redirect به Home)، بدون redirect chain/loop؛ URL/slug طبق قرارداد | SEO-AC-08، SM-09؛ HTTP |
| QA-11-04 | تست access staging و Production | staging محافظت و noindex تکمیلی؛ robots به‌تنهایی کافی نیست؛ noindex ناخواسته روی URLهای هدف Production صفر؛ asset قابل crawl | SEO-AC-15؛ headers/access |
| QA-11-05 | بررسی خبر، Discover، محتوای برند و آماده‌سازی GSC | خبر اصیل، تاریخ و تصویر مجاز ترجیحاً ≥1200px، max-image-preview:large طبق SEO؛ Search Console آماده, برنامه پایش ثبت؛ بدون تضمین Discover/index | SEO-AC-17…19؛ review |
| AC-12 / QA-12-01 Structured Data | parse JSON-LD، Schema validator و Rich Results Test در موارد پشتیبانی | JSON معتبر، مدل/طرح/قیمت/وضعیت واقعی و مطابق متن؛ @id و مالک metadata یکتا؛ بدون Rating/Review/Offer ساختگی یا SearchAction | SEO-AC-10؛ validator |
| AC-13 / QA-13-01 Performance | Network cold-cache و گزارش بودجه §8 | هر سقف مصوب رعایت یا انحراف غیرحیاتی با تصمیم مستند؛ بدون دوباره‌شماری | FE-AC-11؛ HAR |
| QA-13-02 | حداقل ۳ اجرای موبایل به ازای قالب نماینده در شرایط یکسان | میانه هر KPI مطابق هدف یا انحراف مصوب؛ گزارش واقعی، دسکتاپ نیز ثبت؛ معیار noindex وظیفه‌محور | FE §14، SEO-AC-12؛ Lighthouse |
| QA-13-03 | بررسی LCP image، ابعاد، font preload/cache و حرکت | LCP در HTML و eager، تصویر پایین lazy، CSS/JS سبک، فونت محلی WOFF2، بدون ویدئوی autoplay | FE-AC-10؛ trace |
| QA-13-04 | پس از انتشار و داده کافی، CWV صدک 75 | LCP/INP/CLS مطابق اهداف؛ داده ناکافی با وضعیت واقعی، نه Pass | PRD §9.2؛ field report |
| AC-14 / QA-14-01 Browser | ماتریس §4.2، مسیرهای کلیدی، فرم/گالری/فیلتر و همه قالب‌ها | رفتار سازگار، خطای عملکردی صفر؛ نسخه، دستگاه و محدودیت‌ها ثبت | FE-AC-12؛ matrix |
| AC-15 / QA-15-01 Forms | فرم خالی، معتبر مصنوعی، نام trim، موبایل فارسی/عربی، note 300/301 | خطای مرتبط قابل دسترس؛ mobile normalization و validation ساختاری؛ مدل لازم، طرح اختیاری؛ note حداکثر 300؛ بدون ادعای ثبت | PS §7.2، AC-PG08-02؛ video |
| QA-15-02 | قبل/بعد تعامل، Enter و دکمه، JS خاموش و روشن؛ Network/URL/Storage/analytics | هیچ ارسال، ذخیره، URL حاوی PII یا موفقیت جعلی؛ فرم submit-capable و name ارسال‌شونده و submit button ندارد؛ هشدار قبل تعامل و تماس واقعی | CMP-QA-09، FE-AC-08؛ HAR/storage |
| QA-15-03 | vehicle/sale ناموجود، معتبر، ناسازگار، expired/closed/unknown و بدون query | فقط زمینه slug مجاز و رابطه صحیح؛ طرح نامعتبر فعال نیست؛ انتخاب مجدد/تماس؛ noindex | SM-07، PS §6؛ viewport/URL |
| AC-16 / QA-16-01 Content | تطبیق تمام صفحات با منبع رسمی و inventory | مدل/تیپ و واحد تومان، قیمت/استعلام، وضعیت عرضه و فروش، تاریخ/اعتبار و تماس همسان؛ placeholder عمومی صفر | NFR-10، SEO-AC-14؛ sign-off |
| QA-16-02 | بررسی فایل رسانه، license، alt، dimensions و srcset/sizes | تصاویر مجاز، تناسب صحیح و فایل قابل دریافت؛ نام معنادار؛ PDF اختیاری و مکمل HTML؛ font license | FE §11؛ media inventory |
| QA-16-03 | review ادعاهای شرکت، خدمات، خبر و Privacy | اطلاعات واقعی و تأیید مالک؛ عدم ادعای شبکه نمایندگی/رزرو/تضمین غیرواقعی؛ Privacy مطابق رفتار سایت | SEO-AC-18، FR-18…22؛ sign-off |
| AC-17 / QA-17-01 Security | بازبینی URL/query و DOM API با ورودی مصنوعی نامعتبر | allowlist و escape مناسب، عدم eval/Function و HTML خام ناامن، لینک خارجی امن؛ URL خطرناک رد شود | FE §16؛ review |
| QA-17-02 | inventory سورس/public/dist/Git و requests | بدون secret/token/PII، tracking یا third-party غیرمجاز؛ وابستگی با تأیید امنیت و مجوز | NFR-14، FE §16؛ review/HAR |
| QA-17-03 | host HTTPS، header/security و دسترسی | HTTPS و تنظیمات متناسب هاست بررسی شده؛ CSP فرضی بدون تست اعمال نشود | FE §16؛ HTTP |
| AC-18 / QA-18-01 WordPress readiness | review mapping §7، partial/data contracts، URL و assets | همه قالب‌ها مقصد مهاجرت دارند؛ markup قابل template-part و داده قابل Loop؛ تعداد/مسیر ثابت فرض نشده؛ بدون PHP/WP/ACF/plugin فعلی | ARCH-D13…16، FE-AC-13؛ review |
| QA-18-02 | بررسی metadata، URL parity و برنامه migration | یک مالک metadata، سیاست slug و redirect و rollback/phase gate مستند؛ اجرای مهاجرت فاز دوم خارج این پذیرش | ARCH §18؛ docs |
| AC-19 / QA-19-01 Regression | پس از تغییر shared component، CSS/JS یا data contract بازتست مصرف‌کنندگان و journeys | تمام سناریوهای مرتبط و smoke all pages پاس؛ عدم بازگشت باگ | CMP-QA-02، FE-AC-12؛ report |
| QA-19-02 | review diff، build و retest defect | تغییر محدود و قابل بازگشت، هیچ فایل نامرتبط؛ ثبت commit و نتیجه جدید | FE §19؛ diff |
| AC-20 / QA-20-01 Template delivery | بررسی checklist G1…G5 و artifact | خروجی Build استاتیک، ۱۴ قالب P0/P1، مستندات و evidence؛ هیچ ادعای آماده انتشار بدون G6 | ARCH §17/20؛ release manifest |
| QA-20-02 | smoke روی host نهایی و G6 | دامنه/محتوا/HTTPS/HTTP status/robots/sitemap/canonical صحیح؛ کارفرما مجوز داده؛ rollback آماده | SEO §24؛ production report |

## 6. پذیرش کامپوننت‌ها

هر ردیف Registry زیر همان شناسه مصوب COMPONENTS.md را حفظ می‌کند. روش مشترک: render مستقل و داخل صفحات مصرف‌کننده، بررسی ورودی و خروجی، stateهای applicable (default، empty، unknown، single/multiple، long text)، RTL، keyboard، JS disabled و چند instance؛ سپس معیار اختصاصی ردیف. شاهد: DOM، تصویر/ویدئو، گزارش تست و URL/Build. هر alias مانند HP-01 و HP-11 از همان پیاده‌سازی پایه استفاده می‌کند. تغییر component بدون regression مصرف‌کنندگان قابل پذیرش نیست.
| Component ID | Component | Priority | Input / State | Dependency / Consumer | Expected result |
|---|---|---|---|---|---|
| LAY-01 | Document Head | P0 | title، description، canonical، OG، robots، JSON-LD صفحه | تمام صفحات | یک title؛ canonical فقط طبق سیاست محیط؛ بدون metadata تکراری |
| LAY-02 | Header | P0 | لوگو، مسیر جاری، nav، CTA | Desktop/Mobile Navigation | لینک‌های معتبر؛ sticky دسکتاپ مطابق Spec؛ بدون پوشاندن محتوا |
| LAY-03 | Desktop Navigation | P0 | آیتم‌های مصوب، active | Header | aria-current فقط مقصد جاری؛ keyboard کامل |
| LAY-04 | Mobile Navigation | P0 | آیتم‌ها، open/closed | Header + navigation.js | Escape، بازگشت focus، aria-expanded؛ در modal محصورسازی focus و جلوگیری از تعامل پس‌زمینه؛ fallback لینک‌های قابل دسترسی |
| LAY-05 | Footer | P0 | اطلاعات رسمی شرکت، تماس، لینک‌ها | تمام صفحات | بدون اطلاعات یا لینک ساختگی |
| LAY-06 | Breadcrumb | P0 | آرایه label/url، صفحه جاری | صفحات داخلی جز 404 | nav با نام مشخص؛ آخرین آیتم aria-current؛ مطابق Sitemap |
| LAY-07 | Container | P0 | محتوا و عرض متناسب | Foundations | بدون overflow؛ utility نه فایل اجباری |
| LAY-08 | Skip Navigation | P0 | شناسه main | تمام صفحات | اولین مسیر focus قابل استفاده؛ انتقال به main |
| SHR-01 | Button / Link | P0 | label، href یا action، primary/secondary، disabled در صورت نیاز | تمام صفحات | نوع عنصر درست؛ بدون href=# ساختگی؛ disabled واقعی برای button |
| SHR-02 | Icon | P0 | SVG، decorative یا meaningful | کنترل‌ها | تزئینی aria-hidden؛ کنترل icon-only نام قابل دسترسی دارد |
| SHR-03 | Section Heading | P0 | title، توضیح اختیاری، سطح heading | Sections | سطح heading متناسب؛ H1 اضافی ندارد |
| SHR-04 | Status Badge | P0 | status، label | Vehicle/Sale | معنا فقط با رنگ منتقل نشود |
| SHR-05 | Responsive Image | P0 | src، alt، dimensions، sources | Cards/Gallery/Hero | بدون CLS ناشی از ابعاد؛ LCP lazy نیست |
| SHR-06 | Empty State | P0 | reason، message، recovery link | Listings/Related | تفاوت نبود نتیجه و داده نامشخص؛ لینک بازیابی معتبر |
| SHR-07 | Form Field | P0 | label، id، required، hint، error | Inquiry/Select/Textarea | label متصل؛ خطا قابل فهم؛ قرارداد ایمنی §7 |
| SHR-08 | Select | P0 | options، selected، placeholder | Filter/Inquiry | مقدار معتبر، keyboard native؛ label مشخص |
| SHR-09 | Textarea | P0 | label، limit، hint | Inquiry | حد ۳۰۰ نویسه برای note؛ بدون ارسال |
| SHR-10 | Validation Message | P0 | field ID، error/status | Inquiry | ارتباط aria-describedby؛ aria-invalid هنگام خطا؛ بدون موفقیت جعلی |
| SHR-11 | Accordion | P1 | question/title، content | FAQ | details/summary؛ محتوا بدون JS؛ keyboard native |
| SHR-12 | Tabs | P0 | tab IDs، panel IDs، active | Showcase | ارتباط tab/panel؛ arrow keys، Home/End، focus؛ fallback خطی |
| SHR-13 | Carousel Controls | P0 | index، count، prev/next | Hero/Gallery | کنترل با نام روشن؛ یک آیتم بدون کنترل؛ focus پایدار |
| SHR-14 | Contact Information | P0 | شماره، ساعات، آدرس رسمی | Footer/Contact/Services | tel معتبر؛ اطلاعات نامعلوم جعل نشود |
| SHR-15 | Purchase CTA | P0 | label، vehicle/sale context، destination | Home/Vehicle/Sale | مقصد واقعی؛ context معتبر؛ بدون CTA فروش فعال برای طرح نامعتبر |
| VEH-01 | Vehicle Card | P0 | model، slug، image، price، availability، summary | SHR-04/05/15 | لینک Detail؛ قیمت و وضعیت هماهنگ؛ بدون nested interactive |
| VEH-02 | Vehicle Grid | P0 | فهرست خودروها | VEH-01 | همه خودروها در HTML؛ empty state مناسب |
| VEH-03 | Vehicle Filter | P0 | brand/body/powertrain، count، query | VEH-02 + vehicle-filter.js | AND بین محورها، reset، back/forward، invalid ignored؛ fallback کامل |
| VEH-04 | Vehicle Showcase | P0 | ۳–۶ مدل یا تعداد واقعی کمتر | SHR-12 + vehicle-showcase.js | تصویر، مشخصات، قیمت و CTA همگام؛ همه مدل‌ها در HTML |
| VEH-05 | Vehicle Gallery | P0 | تصاویر، alt، index | SHR-05/13 + vehicle-gallery.js | کنترل keyboard؛ تصویر اولیه قابل مشاهده؛ بدون JS تصاویر قابل دسترسی |
| VEH-06 | Vehicle Specifications | P0 | گروه مشخصات، label/value/unit | Detail | جدول با header یا dl معنایی؛ مقدار نامعلوم صفر نیست |
| VEH-07 | Vehicle Features | P0 | فهرست امکانات واقعی | Detail | لیست معنایی؛ ویژگی تأییدنشده حذف |
| VEH-08 | Vehicle Price | P0 | amount/type/date یا inquiry | Card/Detail | واحد تومان روشن؛ قیمت نامعلوم استعلام؛ منبع واقعی |
| VEH-09 | Vehicle Availability | P0 | available/coming_soon/unavailable/unknown | Card/Detail | unknown معادل موجود نیست؛ label یکسان |
| VEH-10 | Vehicle Purchase Actions | P0 | vehicle slug، CTA، contact | SHR-15 | استعلام/درخواست/فروش مطابق وضعیت واقعی |
| VEH-11 | Related Sales | P0 | طرح‌های مرتبط با مدل | SAL-01 | رابطه واقعی؛ طرح منقضی بدون CTA فعال؛ empty امن |
| SAL-01 | Sale Card | P0 | title، slug، vehicles، dates، status | SHR-04/05 | مقصد Detail؛ وضعیت و تاریخ واقعی |
| SAL-02 | Sale Listing | P0 | طرح‌ها و وضعیت | SAL-01 | فهرست HTML؛ طرح معتبر و منقضی قابل تمایز |
| SAL-03 | Sale Status | P0 | upcoming/active/expired/closed/unknown | Card/Detail | تطابق با تاریخ و توقف رسمی؛ unknown فعال نیست |
| SAL-04 | Sale Dates | P0 | start/end، timezone | Card/Detail | time با datetime معتبر؛ نمایش فارسی؛ Asia/Tehran |
| SAL-05 | Sale Conditions | P0 | شرایط رسمی، مدارک/محدودیت، منبع | Detail | بدون ادعای غیررسمی؛ متن در HTML؛ PDF مکمل |
| SAL-06 | Payment Conditions Table | P0 | ردیف‌ها، مبالغ، موعد و واحد | SAL-05 | caption/header معنایی؛ scroll کنترل‌شده؛ بدون پرداخت آنلاین |
| SAL-07 | Related Vehicles | P0 | مدل‌های مرتبط | VEH-01 | پشتیبانی چند مدل؛ لینک واقعی؛ بدون رابطه فرضی |
| NWS-01 | News Card | P1 | title، slug، image، date، excerpt | SHR-05 | لینک Detail؛ تاریخ و تصویر معتبر |
| NWS-02 | News Grid | P1 | فهرست مقالات | NWS-01 | HTML کامل؛ empty state؛ بدون infinite scroll اجباری |
| NWS-03 | Article Header | P1 | title، lead، image، metadata | NWS-05 | H1 یکتا در Detail؛ تصویر شاخص معتبر |
| NWS-04 | Article Content | P1 | body، headings، media، links | Detail | HTML معنایی؛ H2/H3؛ محتوای غیرقابل اعتماد sanitize در فاز CMS |
| NWS-05 | Article Metadata | P1 | published/modified، author در صورت تأیید | Card/Detail | ISO datetime؛ تاریخ اصلاح واقعی؛ نویسنده جعلی ممنوع |
| NWS-06 | Related Articles | P1 | مقالات مرتبط | NWS-01 | لینک مرتبط واقعی؛ عدم تکرار مقاله جاری |
| HP-01 | Header | P0 | قرارداد LAY-02 | LAY-02 | alias؛ بدون پیاده‌سازی تکراری |
| HP-02 | Hero Slider | P0 | ۱–۳ اسلاید، تصویر، متن، CTA | SHR-05/13 + hero-slider.js | H1 ثابت؛ بدون autoplay؛ اسلاید اول eager؛ fallback اول؛ کنترل برای چند اسلاید |
| HP-03 | Brand Showcase | P1 | برند واقعی، لوگو، slug | SHR-05 | لینک /vehicles/?brand=slug؛ بدون صفحه برند مستقل |
| HP-04 | Vehicle Showcase | P0 | مدل‌های منتخب | VEH-04 | alias؛ جزئیات و CTA همگام؛ لینک همه خودروها |
| HP-05 | Sales Offers | P0 | حداکثر ۳ طرح واقعی | SAL-01 | active/upcoming/recent expired؛ تفکیک empty/unknown |
| HP-06 | About Us | P0 | معرفی کوتاه رسمی | SHR-03 | لینک About؛ بدون ادعای ساختگی |
| HP-07 | Why Us | P1 | مزیت‌های قابل اثبات | SHR-03/02 | بدون آمار و تضمین جعلی |
| HP-08 | After-sales Services | P1 | خدمات واقعی، CTA | SHR-03/14 | لینک Services؛ بدون نمایندگی فرضی |
| HP-09 | Latest News | P1 | حداکثر ۳ خبر واقعی | NWS-01 | لینک News؛ تاریخ معتبر |
| HP-10 | Purchase CTA + Mobile Sticky CTA | P0 | درخواست خرید و تماس | SHR-15/14 | sticky فقط موبایل Homepage؛ safe-area و فضای انتهایی؛ عدم پوشش focus یا modal |
| HP-11 | Footer | P0 | قرارداد LAY-05 | LAY-05 | alias؛ یک منبع مشترک |

### 6.1 معیارهای مشترک کامپوننت (مراجع اصلی)

| ID | Category | Expected |
|---|---|---|
| CMP-QA-01 | HTML/Build | HTML معتبر، include حل‌شده، بدون خطای Build یا metadata/ID تکراری |
| CMP-QA-02 | Reuse | منبع واحد اجزای مشترک؛ چند instance مستقل؛ regression تمام مصرف‌کنندگان |
| CMP-QA-03 | States | default/empty/unknown/single/multiple/long text؛ بدون داده جعلی |
| CMP-QA-04 | Responsive | 320/375/390/768/1024/1440 و مرز breakpoint، landscape، zoom؛ RTL بدون overflow |
| CMP-QA-05 | Accessibility | keyboard، focus، screen reader، contrast، target، reduced motion؛ WCAG 2.2 AA |
| CMP-QA-06 | Progressive Enhancement | JS خاموش/خطادار؛ محتوای اصلی و لینک‌ها باقی؛ کنترل غیرعملی حذف/غیرفعال |
| CMP-QA-07 | Business Rules | قیمت، وضعیت، تاریخ و رابطه مدل/طرح سازگار در همه صفحات |
| CMP-QA-08 | Filter | query معتبر/نامعتبر، reset، no result، Back/Forward و بدون JS |
| CMP-QA-09 | Privacy | بدون ارسال، ذخیره یا leakage فرم حتی Enter/JS off؛ هشدار و تماس واقعی |
| CMP-QA-10 | SEO | H1، metadata، canonical، alt، links، breadcrumb و Schema واقعی؛ robots/sitemap طبق محیط |
| CMP-QA-11 | Performance | بودجه دارایی، LCP image، CLS، Lighthouse واقعی با گزارش محیط |
| CMP-QA-12 | Compatibility | Chrome/Firefox/Edge/Safari؛ نسخه و محدودیت پوشش ثبت شود |
| CMP-QA-13 | Hosting | nested routes، assets، 404 واقعی، بدون SPA fallback و staging محافظت‌شده |
| CMP-QA-14 | WordPress readiness | عدم وابستگی markup به runtime include؛ قرارداد داده و mapping مستند |

## 7. پذیرش ۱۴ قالب و مسیرهای کاربر

هر ردیف Page Registry از PAGE_SPECIFICATIONS.md است. پیش‌شرط: Build نماینده و داده/صفحه مرتبط حاضر؛ اجرا روی تمام حالت‌های لازم و مراجع بخش 5. اولویت P0/P1 به معنی الزام تحویل کامل است. WordPress target صرفاً نگاشت فاز دوم است.

| ID | Template | URL | Priority | WordPress target |
|---|---|---|---|---|
| PG-01 | Homepage | `/` | P0 | `front-page.php` |
| PG-02 | Vehicles Listing | `/vehicles/` | P0 | `archive-vehicle.php` |
| PG-03 | Vehicle Detail | `/vehicles/{brand-model}/` | P0 | `single-vehicle.php` |
| PG-04 | Sales Listing | `/sales/` | P0 | `archive-sale.php` |
| PG-05 | Sale Detail | `/sales/{slug}/` | P0 | `single-sale.php` |
| PG-06 | About | `/about/` | P0 | `page-about.php` |
| PG-07 | Contact | `/contact/` | P0 | `page-contact.php` |
| PG-08 | Purchase Inquiry | `/purchase-inquiry/` | P0 | `page-purchase-inquiry.php` |
| PG-09 | 404 | `/404.html` | P0 | `404.php` |
| PG-10 | News Listing | `/news/` | P1 | `home.php` |
| PG-11 | News Detail | `/news/{slug}/` | P1 | `single-post.php` |
| PG-12 | Services | `/services/` | P1 | `page-services.php` |
| PG-13 | FAQ | `/faq/` | P1 | `page-faq.php` |
| PG-14 | Privacy Policy | `/privacy-policy/` | P1 | `page-privacy-policy.php` |

### 7.1 PG-01 — Homepage

**روش اجرا و پیش‌شرط خاص:** ورود مستقیم و بررسی ترتیب HP-01…11؛ click/swipe/keyboard و JS off؛ تغییر مدل، وضعیت، اسلاید و viewport؛ تطبیق مرجع طرح ۵ و CTA.

**معیارهای پذیرش مصوب (همه NOT RUN):**

- [ ] **AC-PG01-01:** ترتیب و هر ۱۱ بخش طبق سند مرجع است؛ حذف یا تغییر بخش مصوب بدون تأیید انجام نشده.
- [ ] **AC-PG01-02:** Hero/Showcase، حالت تک/چند، همگام‌سازی محتوای مدل و CTA، مسیر بدون JS و کنترل کیبورد تست می‌شود.
- [ ] **AC-PG01-03:** CTA اصلی و ثانویه در موبایل و دسکتاپ ثابت؛ نوار ثابت موبایل، safe-area، زوم و عدم پوشش فوکوس بررسی شده؛ دسکتاپ نوار ثابت ندارد.
- [ ] **AC-PG01-04:** تصاویر و ادعاهای نمونه با داده تأییدشده جایگزین؛ مقاصد لینک، قیمت و وضعیت طرح و خودرو درست باشند. معیارهای AC-01…AC-18 سند Homepage و UJ-AC مرتبط نیز در QA ردیابی شوند.

**شواهد:** گزارش آزمون با URL و commit، expected/actual هر معیار، تصویر/DOM/HTTP یا گزارش رسمی محتوا مطابق سناریو.

### 7.2 PG-02 — Vehicles Listing

**روش اجرا و پیش‌شرط خاص:** داده چندبرندی و تک‌برند؛ فیلتر هر محور و AND سه‌محوره؛ query نامعتبر، count، Reset و popstate؛ JS off.

**معیارهای پذیرش مصوب (همه NOT RUN):**

- [ ] **AC-PG02-01:** همه مدل‌های تأییدشده و لینک صحیح Detail، وضعیت/قیمت یکسان با صفحه جزئیات.
- [ ] **AC-PG02-02:** هر محور به‌تنهایی، ترکیب سه‌محوره، بدون نتیجه، Reset و تک‌برند با مجموعه داده تست پوشش داده شوند.
- [ ] **AC-PG02-03:** بدون JS فهرست کامل و لینک‌ها قابل استفاده باشد؛ کنترل غیرفعال گمراه‌کننده نمایش داده نشود.

**شواهد:** گزارش آزمون با URL و commit، expected/actual هر معیار، تصویر/DOM/HTTP یا گزارش رسمی محتوا مطابق سناریو.

### 7.3 PG-03 — Vehicle Detail

**روش اجرا و پیش‌شرط خاص:** مدل با چند تیپ و پیشرانه‌های متفاوت، گالری تک/چند و تصویر اختیاری؛ بررسی HTML و لینک فروش/Inquiry؛ واحدها با سند رسمی.

**معیارهای پذیرش مصوب (همه NOT RUN):**

- [ ] **AC-PG03-01:** مشخصات همان تیپ/نسخه، ارقام با واحد صحیح و مستقیم در HTML؛ هیچ اطلاعات نسخه جهانی به تیپ داخلی نسبت داده نشده.
- [ ] **AC-PG03-02:** گالری چند/تک تصویر و نبود فایل اختیاری، کیبورد، تناسب تصویر و وضعیت بدون JS.
- [ ] **AC-PG03-03:** قیمت/استعلام، وضعیت عرضه و طرح مرتبط با نسخه صحیح؛ CTA تماس و مدل منتخب در مقصد Inquiry مشخص؛ بدون بازگشت اجباری به خانه.
- [ ] **AC-PG03-04:** در صورت اختلاف تیپ‌ها، روش نمایش مصوب از ترکیب قیمت/ویژگی دو تیپ جلوگیری کند.

**شواهد:** گزارش آزمون با URL و commit، expected/actual هر معیار، تصویر/DOM/HTTP یا گزارش رسمی محتوا مطابق سناریو.

### 7.4 PG-04 — Sales Listing

**روش اجرا و پیش‌شرط خاص:** داده active/upcoming/expired/closed/unknown و empty؛ بررسی ترتیب فعال، آتی، آرشیو و همسانی با Detail؛ تاریخ با منبع فروش.

**معیارهای پذیرش مصوب (همه NOT RUN):**

- [ ] **AC-PG04-01:** وضعیت همه کارت‌ها با بخشنامه و Sale Detail سازگار؛ تاریخ انتشار با تاریخ اعتبار اشتباه نشود.
- [ ] **AC-PG04-02:** سناریوی فعال، آتی، منقضی، متوقف/نامشخص و بدون طرح فعال با مسیر تماس و جزئیات معتبر.
- [ ] **AC-PG04-03:** هیچ CTA ثبت‌نام یا رزرو آنلاین و هیچ ظرفیت لحظه‌ای ساختگی نمایش داده نشود.

**شواهد:** گزارش آزمون با URL و commit، expected/actual هر معیار، تصویر/DOM/HTTP یا گزارش رسمی محتوا مطابق سناریو.

### 7.5 PG-05 — Sale Detail

**روش اجرا و پیش‌شرط خاص:** طرح چندمدلی، مبلغ قطعی/پایه/علی‌الحساب، بدون PDF و expired/closed/unknown؛ مقایسه زمان و CTA با بخشنامه.

**معیارهای پذیرش مصوب (همه NOT RUN):**

- [ ] **AC-PG05-01:** وضعیت و تاریخ طبق قاعده فروش؛ مبلغ و نوع قیمت (قطعی/پایه/علی‌الحساب) صریح و مطابق بخشنامه.
- [ ] **AC-PG05-02:** متن شرایط بدون PDF قابل دسترسی؛ فایل اختیاری لینک سالم؛ ارتباط به مدل درست.
- [ ] **AC-PG05-03:** طرح بسته یا نامشخص اقدام فعال ثبت‌نام ندارد؛ CTA تماس برای بررسی وضعیت یا طرح‌های جدید استفاده شود.

**شواهد:** گزارش آزمون با URL و commit، expected/actual هر معیار، تصویر/DOM/HTTP یا گزارش رسمی محتوا مطابق سناریو.

### 7.6 PG-06 — About

**روش اجرا و پیش‌شرط خاص:** تطبیق ادعا، تصاویر و مجوز با منبع رسمی و مسیر تماس/خودرو؛ بدون ادعای شبکه نمایندگی.

**معیارهای پذیرش مصوب (همه NOT RUN):**

- [ ] **AC-PG06-01:** تمام ادعاهای شرکت، سابقه، مجوز، تصاویر و آمار دارای تأیید؛ نمونه طراحی به‌عنوان محیط واقعی معرفی نشده.
- [ ] **AC-PG06-02:** کاربر از صفحه به تماس و محصولات معتبر می‌رسد؛ بدون ادعای نمایندگی رسمی نامستند.

**شواهد:** گزارش آزمون با URL و commit، expected/actual هر معیار، تصویر/DOM/HTTP یا گزارش رسمی محتوا مطابق سناریو.

### 7.7 PG-07 — Contact

**روش اجرا و پیش‌شرط خاص:** تست tel و لینک مسیر دفتر مرکزی روی موبایل؛ ساعات غایب، کانال واقعی و عدم map embed.

**معیارهای پذیرش مصوب (همه NOT RUN):**

- [ ] **AC-PG07-01:** شماره، کانال و لینک مسیریابی به مقصد واقعی تأییدشده برسند؛ تلفن در موبایل قابل شماره‌گیری.
- [ ] **AC-PG07-02:** فقط دفتر مرکزی؛ نبود ساعات/کانال با داده ساختگی پر نشود؛ عدم وجود ادعای شبکه نمایندگی.

**شواهد:** گزارش آزمون با URL و commit، expected/actual هر معیار، تصویر/DOM/HTTP یا گزارش رسمی محتوا مطابق سناریو.

### 7.8 PG-08 — Purchase Inquiry

**روش اجرا و پیش‌شرط خاص:** اجرای QA-15-01…03 با داده مصنوعی، Enter و JS off، Network/Storage/URL؛ بررسی noindex و تماس.

**معیارهای پذیرش مصوب (همه NOT RUN):**

- [ ] **AC-PG08-01:** محتوای مرتبط مدل/طرح درست؛ نبود یا نامعتبر بودن پارامتر بدون خطا یا انتخاب اشتباه مدیریت شود.
- [ ] **AC-PG08-02:** نمونه ورودی خالی/نامعتبر/معتبر با error واضح و قابل دسترس؛ نتیجه فقط اعتبارسنجی محلی و یادآوری عدم ارسال باشد.
- [ ] **AC-PG08-03:** بررسی Network، URL، LocalStorage/SessionStorage، متن خروجی و حالت JS disabled نشان دهد هیچ داده فرم ارسال یا ذخیره نمی‌شود؛ پیام «ثبت شد» وجود ندارد.
- [ ] **AC-PG08-04:** تماس واقعی کنار فرم قابل استفاده است؛ ادامه مسیر نیازمند فرم، OTP، اطلاعات حساس، بارگذاری یا پرداخت نیست.

**شواهد:** گزارش آزمون با URL و commit، expected/actual هر معیار، تصویر/DOM/HTTP یا گزارش رسمی محتوا مطابق سناریو.

### 7.9 PG-09 — 404

**روش اجرا و پیش‌شرط خاص:** درخواست مستقیم مسیر ناموجود روی host و بررسی status و مسیر بازگشت بدون JS.

**معیارهای پذیرش مصوب (همه NOT RUN):**

- [ ] **AC-PG09-01:** آدرس ناموجود در محیط استقرار HTTP 404 واقعی و صفحه بازیابی را برگرداند.
- [ ] **AC-PG09-02:** لینک خانه/خودروها سالم و بدون JS کار کنند؛ بدون loop یا redirect به URL نامعتبر.

**شواهد:** گزارش آزمون با URL و commit، expected/actual هر معیار، تصویر/DOM/HTTP یا گزارش رسمی محتوا مطابق سناریو.

### 7.10 PG-10 — News Listing

**روش اجرا و پیش‌شرط خاص:** حالت ۰/۱/چند خبر، ترتیب نزولی و لینک Detail؛ کنترل تاریخ و عدم Pagination در فاز اول.

**معیارهای پذیرش مصوب (همه NOT RUN):**

- [ ] **AC-PG10-01:** تمام مطالب مصوب قابل کشف و عنوان/تاریخ/تصویر و مقصد صحیح باشند.
- [ ] **AC-PG10-02:** ترتیب زمانی معتبر، حالت تک/چند/بدون خبر و Responsive تست شود؛ خبر ساختگی منتشر نشود.

**شواهد:** گزارش آزمون با URL و commit، expected/actual هر معیار، تصویر/DOM/HTTP یا گزارش رسمی محتوا مطابق سناریو.

### 7.11 PG-11 — News Detail

**روش اجرا و پیش‌شرط خاص:** خواندن HTML خام، تاریخ انتشار/اصلاح واقعی، منبع/نویسنده، تصویر Discover و ارتباط خودرو/فروش؛ بررسی schema.

**معیارهای پذیرش مصوب (همه NOT RUN):**

- [ ] **AC-PG11-01:** تاریخ، نویسنده/منبع، تصویر و متن واقعی و غیرتکراری؛ مقاله بدون JS قابل استفاده.
- [ ] **AC-PG11-02:** لینک خودرو/طرح مرتبط صحیح؛ metadata و schema با محتوا منطبق؛ تصویر responsive و نسبت صحیح.

**شواهد:** گزارش آزمون با URL و commit، expected/actual هر معیار، تصویر/DOM/HTTP یا گزارش رسمی محتوا مطابق سناریو.

### 7.12 PG-12 — Services

**روش اجرا و پیش‌شرط خاص:** بررسی اطلاعات خدمات و مسیر تماس با سند رسمی؛ تست نبود رزرو و ادعای ساختگی.

**معیارهای پذیرش مصوب (همه NOT RUN):**

- [ ] **AC-PG12-01:** شرح خدمات، محدوده و گارانتی با سند رسمی تطابق دارد و کاربر راه ارتباطی واضح دارد.
- [ ] **AC-PG12-02:** ادعای نمایندگی/رزرو/تضمین غیرواقعی و CTA نامرتبط فروش وجود ندارد.

**شواهد:** گزارش آزمون با URL و commit، expected/actual هر معیار، تصویر/DOM/HTTP یا گزارش رسمی محتوا مطابق سناریو.

### 7.13 PG-13 — FAQ

**روش اجرا و پیش‌شرط خاص:** باز و بسته کردن details/summary با کیبورد و JS off؛ تست screen reader و لینک‌ها.

**معیارهای پذیرش مصوب (همه NOT RUN):**

- [ ] **AC-PG13-01:** همه پاسخ‌ها تأییدشده، بدون وعده نامستند، و پیوندها معتبر هستند.
- [ ] **AC-PG13-02:** کیبورد و screen reader به هر سؤال/پاسخ دسترسی دارند؛ نبود JS پاسخ‌ها را پنهان نمی‌کند.

**شواهد:** گزارش آزمون با URL و commit، expected/actual هر معیار، تصویر/DOM/HTTP یا گزارش رسمی محتوا مطابق سناریو.

### 7.14 PG-14 — Privacy Policy

**روش اجرا و پیش‌شرط خاص:** مقایسه متن با رفتار واقعی فرم، Hosting و سرویس ثالث؛ تأیید مسئول محتوا و لینک Footer.

**معیارهای پذیرش مصوب (همه NOT RUN):**

- [ ] **AC-PG14-01:** مسئول ذی‌ربط متن را با رفتار واقعی سایت و Hosting تأیید کرده باشد.
- [ ] **AC-PG14-02:** مسیر از Footer سالم، متن خوانا و هیچ ادعای متناقض با فرم یا سرویس‌های ثالث ندارد. اگر الزام انتشار پیش از Launch مشخص شد، اولویت با تأیید بازبینی شود.

**شواهد:** گزارش آزمون با URL و commit، expected/actual هر معیار، تصویر/DOM/HTTP یا گزارش رسمی محتوا مطابق سناریو.

### 7.15 ردیابی Homepage v1.1 — شناسه‌های اصلی

نام کامل شناسه به‌صورت HOMEPAGE_SPEC:AC-xx ثبت شود تا با دسته‌های AC-01…20 این سند اشتباه نشود. اجرا طبق PG-01 و بخش 5؛ همه NOT RUN.

- [ ] AC-01: ترتیب 11 بخش مطابق طرح E/۵ و محتوای واقعی؛ طرح Figma تأییدشده مبنای تطبیق بصری است؛ هر تغییر تأیید شده است.
- [ ] AC-02: Header و Footer مشترک، تمام لینک‌های انتشار معتبر و بدون خطای 404 ناخواسته.
- [ ] AC-03: Hero تک/چند اسلاید، کنترل کیبورد، fallback بدون JS، تصویر LCP مناسب.
- [ ] AC-04: برندها و خودروها واقعی؛ انتخاب مدل تمام داده‌ها و CTA مرتبط را همزمان تغییر می‌دهد؛ حالت تک‌مدل و بدون JS تست شده است.
- [ ] AC-05: قیمت/استعلام، وضعیت عرضه و اعتبار فروش با داده رسمی سازگار؛ حالت بدون فروش فعال و داده نامشخص تست شده است.
- [ ] AC-06: معرفی، مزایا، خدمات و خبرها فاقد ادعا یا محتوای جعلی؛ حالت خالی P1 تعیین شده است.
- [ ] AC-07: تماس و درخواست خرید مقصد صحیح دارند؛ هیچ ارسال یا موفقیت جعلی وجود ندارد.
- [ ] AC-08: Responsive و RTL در viewportهای پیشنهادی، بدون سرریز ناخواسته؛ متن لاتین و اعداد خوانا.
- [ ] AC-09: HTML Validation، Console Errors، Broken Links، keyboard، screen reader، contrast و reduced motion بررسی شده‌اند.
- [ ] AC-10: Title، Description، H1، canonical، OG، JSON-LD، indexability و sitemap/robots مطابق محیط بررسی شده‌اند.
- [ ] AC-11: Build تولیدی موفق؛ Lighthouse و بودجه رسانه ثبت شده؛ موارد عدم تحقق هدف مستند و برای انتشار تعیین تکلیف شده‌اند.
- [ ] AC-12: Chrome، Firefox، Edge و Safari در محیط‌های قابل دسترس تست شده‌اند؛ محدودیت پوشش مرورگر ثبت شود.
- [ ] AC-13: تصاویر دارای مجوز، نسبت درست، alt و ابعاد مناسب؛ لینک‌های بدون JS قابل استفاده‌اند.
- [ ] AC-14: Regression صفحات مشترک پس از تغییر Header/Footer و تعاملات انجام شده است.
- [ ] AC-15: اولویت CTAهای Hero در دسکتاپ و موبایل یکسان است؛ مسیرهای مدل، همه خودروها، همه طرح‌ها و خرید/تماس مقصد درست دارند.
- [ ] AC-16: نوار ثابت پایین Homepage موبایل (درخواست خرید + تماس) در viewport واقعی، safe-area، بزرگنمایی و ناوبری کیبورد هیچ محتوا یا فوکوسی را نمی‌پوشاند؛ در دسکتاپ وجود ندارد.
- [ ] AC-17: ساختار، توکن‌ها و سلسله‌مراتب بصریِ خروجی مرورگر با Figma بررسی شده‌اند؛ نمونه‌های لوگو، رسانه، اطلاعات عرضه/قیمت و تماس با داده معتبر جایگزین شده‌اند؛ تعاملات در مرورگر تست شده‌اند.
- [ ] AC-18: مسیرهای UJ-01 تا UJ-06 و معیارهای مرتبط USER_JOURNEY.md در صفحات تکمیل‌شده بررسی شده‌اند.
### 7.16 ردیابی User Journey

هر مسیر UJ-01…06 از ورود تا مقصد نهایی در موبایل و دسکتاپ، با لینک واقعی و حالت بازیابی تست شود؛ Journey خدمات و خبر نباید کاربر را مجبور به خرید کند.

| ID | Scenario | Expected | Priority |
|---|---|---|---|
| UJ-AC-01 | قصد خرید فوری از Homepage | دکمه شرایط فروش در Hero و Header به مقصد درست برسد | P0 |
| UJ-AC-02 | مدل شاخص | تمام داده‌ها/مقاصد CTA با تغییر مدل همگام شوند | P0 |
| UJ-AC-03 | خودروی غیرشاخص | لینک همه خودروها از Showcase قابل تشخیص و معتبر باشد | P0 |
| UJ-AC-04 | برند و فیلتر | نمایش مدل‌های منطبق، پاک‌سازی و حالت بدون نتیجه | P0 |
| UJ-AC-05 | صفحه خودرو | دسترسی مستقیم به فروش مرتبط یا استعلام بدون بازگشت به خانه | P0 |
| UJ-AC-06 | طرح معتبر/پایان‌یافته | برچسب، تاریخ و CTA صحیح؛ بدون وعده خرید/رزرو نامعتبر | P0 |
| UJ-AC-07 | قیمت و عرضه | داده واقعی یا استعلام/عدم اعلام؛ بدون ساختگی | P0 |
| UJ-AC-08 | فرم استاتیک | عدم ارسال/ذخیره و پیام موفقیت جعلی؛ تماس واقعی در دسترس | P0 |
| UJ-AC-09 | موبایل | نوار ثابت با دو CTA؛ عدم پوشاندن محتوا و فوکوس؛ بدون Search | P0 |
| UJ-AC-10 | ورود مستقیم / 404 | کاربر از صفحه داخلی به اقدام مرتبط برسد یا مسیر بازیابی داشته باشد | P0 |
| UJ-AC-11 | کیبورد و بدون JS | لینک‌های اصلی، ناوبری و fallback قابل استفاده؛ وضعیت فوکوس درست | P0 |
| UJ-AC-12 | خدمات و اخبار | مسیر مرتبط برای مخاطب خدمات یا محتوا بدون اجبار به خرید | P1 |
| UJ-AC-13 | کیفیت | اهداف Performance, SEO و Accessibility طبق Scope بررسی و نتایج واقعی ثبت شوند | P0 |


## 8. Performance Acceptance Protocol

| Metric | سقف / هدف مصوب |
|---|---:|
| Initial CSS (gzip) | ≤35 KB |
| Initial JS (gzip) | ≤50 KB |
| Initial WOFF2 مجموع | ≤150 KB |
| Initial Hero image | ≤300 KB |
| Initial cold transfer مجموع | ≤800 KB |
| LCP | ≤2.5s |
| INP | ≤200ms |
| CLS | ≤0.1 |
| Lighthouse Performance | ≥90 |
| Lighthouse Accessibility | ≥95 |
| Lighthouse Best Practices | ≥95 |
| Lighthouse SEO (صفحات عمومی قابل Index) | 100 |

پروتکل:
1. Build ثابت، host/preview مشخص، مرورگر و Lighthouse version ثابت، پروفایل mobile واحد، viewport، CPU/network throttling و شرایط cache سرد ثبت شوند؛ افزونه‌های اثرگذار خاموش و اجرای همزمان پرهیز شود.
2. حداقل سه اجرای Mobile Lighthouse برای هر قالب نماینده در همان شرایط؛ میانه هر KPI از مجموعه اجراها (نه انتخاب بهترین اجرا). URLهای نماینده شامل Home، خودرو Listing/Detail، فروش Listing/Detail، خبر Listing/Detail و سایر قالب‌ها. تست دسکتاپ نیز ثبت شود. گزارش HTML/JSON و تاریخ و نسخه نگه داشته شوند.
3. Network trace اولیه روی cache سرد بدون کلیک/scroll؛ جمع transfer اولیه بدون دوباره‌شماری، CSS/JS gzip جداگانه اندازه‌گیری یا محاسبه و روش مشخص شود؛ فونت و Hero نسخه واقعاً دریافت‌شده در viewport. اگر compression میزبان موجود نیست، برآورد gzip با مقدار واقعی انتقال اشتباه نشود. بودجه در قالب‌های مربوط بررسی شود؛ Hero در صفحه فاقد Hero با دلیل N/A.
4. بررسی LCP element، ابعاد img، layout shift، critical CSS/JS، lazy loading مناسب، local WOFF2، preload انتخابی و cache assetهای hashدار. هیچ کاهش کیفیت رسانه یا حذف قابلیت مصوب صرفاً برای کسب عدد بدون تأیید.
5. Lighthouse SEO=100 برای صفحات عمومی قابل Index هدف است؛ Inquiry عمداً noindex و 404 وظیفه متفاوت دارند؛ امتیاز SEO خام برای این دو نباید موجب حذف noindex یا تغییر HTTP 404 شود. Accessibility score جایگزین WCAG دستی نیست.
6. LCP/CLS آزمایشگاهی برای تشخیص، INP میدانی پس از انتشار و داده کافی؛ TBT جای INP نیست. صدک 75 داده میدانی (موبایل/دسکتاپ در صورت دسترسی) ارزیابی شود. پیش از داده کافی، QA-13-04 هنوز NOT RUN/BLOCKED و Gate پایش پس از انتشار است؛ عدم داده میدانی نباید به‌عنوان PASS ثبت شود و به‌تنهایی مانع تحویل قالب نیست.
7. انحراف هدف عملکرد با عدد، شدت، علت، اثر و اقدام ثبت و برای تصمیم مسئول پذیرش ارجاع شود. استثنای غیرحیاتی مصوب در سجل استثنا ثبت می‌شود و به معنی تحقق عدد نیست؛ الزامات حیاتی قابل چشم‌پوشی نیستند.

| URL / Build | Device / Profile | Run 1 | Run 2 | Run 3 | Median | Target | Status | Evidence |
|---|---|---|---|---|---|---|---|---|
| نمونه تکمیل‌نشده | — | — | — | — | — | طبق جدول | NOT RUN | — |

## 9. قرارداد داده و Edge Cases

| Scenario | Expected | Trace |
|---|---|---|
| قیمت غایب یا نامعلوم | استعلام/عدم اعلام طبق داده؛ صفر جای null نیست؛ مبلغ، نوع، واحد تومان و تاریخ واقعی؛ تبدیل IRR صحیح | FR-07، VEH-08 |
| خودرو available / coming_soon / unavailable / unknown | برچسب و CTA منطبق در Home/List/Detail؛ unknown معادل موجود نیست | FR-05، VEH-09 |
| فروش upcoming / active / expired / closed / unknown | تاریخ و وضعیت معتبر؛ توقف رسمی مقدم؛ برای تاریخ بدون ساعت تا پایان روز Asia/Tehran مگر قاعده رسمی دیگر؛ ساعت مرورگر منبع حقیقت نیست؛ نامشخص/بسته CTA فعال ندارد | FR-14، SAL-03/04 |
| طرح چندمدل یا model/sale ناسازگار | روابط واقعی قابل کشف؛ زمینه ناسازگار حذف و انتخاب مجدد/تماس | FR-13، SM-07 |
| طرح منقضی دارای ارزش محتوایی | حفظ URL مفید و وضعیت روشن، حذف CTA فعال و مسیر جدید؛ indexability مطابق SEO | SEO-D03 |
| فیلتر بدون نتیجه یا داده اولیه نامشخص | پیام متمایز، Reset؛ نتیجه خالی فیلتر 404 نیست | VEH-03، SHR-06 |
| query نامعتبر/تکراری | فقط یک مقدار معتبر در هر محور طبق قرارداد؛ عدم رفتار ناامن یا ایجاد صفحه SEO مستقل؛ تفسیر پارامتر مبهم خارج قرارداد باید برای تصمیم ثبت شود | SM-06، QA-05-02 |
| نبود PDF/عکس اختیاری | لینک خراب و placeholder عمومی وجود ندارد؛ متن اصلی در HTML | FR-10 |
| ورودی فرم نامعتبر یا معتبر | اعتبارسنجی محلی؛ اطلاعات واقعی درخواست نشود؛ عدم ارسال/ذخیره حتی Enter و JS off؛ بدون وعده تماس | QA-15-01…03 |
| slug ناشناخته | 404 واقعی میزبان و لینک بازیابی بدون JS | QA-11-03 |

## 10. شدت باگ، وضعیت و سیاست پذیرش

| Severity | تعریف | مثال |
|---|---|---|
| S0 — Blocker | مانع تحویل یا انتشار امن | Build شکست‌خورده، افشای داده شخصی یا secret |
| S1 — Critical | اختلال مسیر حیاتی یا نقض اعتماد/SEO اصلی | CTA خرید خراب، طرح منقضی با CTA فعال |
| S2 — Major | اختلال مهم اما معمولاً با مسیر جایگزین | فیلتر معیوب، منوی موبایل خراب |
| S3 — Minor | ایراد محدود غیرحیاتی | فاصله‌ای که خوانایی یا عمل را مختل نمی‌کند |
| S4 — Cosmetic | تفاوت ظاهری جزئی | ناهماهنگی کوچک آیکن بدون تأثیر معنایی |

- S0=0 و S1=0 در Gate تحویل و انتشار. S2=0 مگر استثنای مستند، محدود و تأییدشده که هیچ الزام حیاتی را نقض نکند. اگر معیار الزامی شکست خورده باشد استثنا به‌تنهایی آن را Pass نمی‌کند؛ یا اصلاح و retest یا Change Request رسمی و تصویب معیار جایگزین لازم است.
- S3/S4 فقط با ثبت Backlog و تأیید مسئول پذیرش قابل تعویق هستند، به شرط عدم نقض معیار الزامی.
- هیچ P0 یا P1 الزامی مربوط به Gate نباید NOT RUN، BLOCKED یا FAIL بماند. N/A فقط برای مورد واقعاً غیرقابل‌اعمال با دلیل و تأیید؛ موارد Production-only در تحویل قالب Deferred to G6 به‌عنوان وابستگی ثبت شوند، نه PASS/N/A جعلی.
- هدف عملکرد و استثنای صریح آن طبق بخش 8 و مستندات مصوب بررسی می‌شود؛ نتایج عددی خام محفوظ‌اند. نقص امنیت، محرمانگی، صحت اطلاعات و مسیر حیاتی قابل اغماض نیست.
- Defect lifecycle پیشنهادی برای ثبت QA: Open → Confirmed → Fixed → Retest → Closed؛ Reopened هنگام شکست retest. فرایند ابزار/issue tracker هنوز تعیین نشده؛ نصب یا اتصال خودکار مجاز نیست.

## 11. Release Gates و Definition of Done

| Gate | پیش‌شرط / آزمون | Exit evidence |
|---|---|---|
| G1 — Foundation | Scope، ابزار و ADR تأیید شده؛ Build، معماری، HTML/CSS/JS، توکن‌ها، dependency policy | AC-01…05؛ Build log، review و inventory |
| G2 — Component | G1؛ تمام Registry و قرارداد مشترک کامپوننت‌ها | AC-06، CMP-QA-01…14 در حوزه component؛ گزارش variant/state و fallback |
| G3 — Page | G2؛ هر ۱۴ قالب و مسیر UJ-01…06، حالات داده | AC-07، AC-PG، Homepage:AC، UJ؛ page report؛ داده نمونه صرفاً در محیط محافظت‌شده |
| G4 — Quality | G3؛ Responsive/RTL/A11y/SEO/schema/performance/browser/forms/security/content/regression روی Build | AC-08…19 در سطح قابل تست قالب؛ گزارش عددی و فهرست موارد خاص Production |
| G5 — Template Delivery | G1…G4 Pass برای موارد قابل‌اعمال؛ تمام P0/P1 و defect policy؛ WordPress readiness | AC-20/QA-20-01؛ manifest سورس/Build، نسخه، مستندات، evidence، limitations و sign-off توسعه/QA/مالک محصول |
| G6 — Production Release | G5؛ دامنه و هاست و محتوا نهایی و تأیید، privacy، URL parity، staging access، canonical/robots/sitemap، HTTP 404، HTTPS، smoke و rollback | QA-20-02؛ SEO pre-launch checklist و تأیید صریح کارفرما/مالک انتشار؛ برنامه پایش |

G6 مجوز عمومی‌سازی است؛ ممکن است G5 پذیرفته شود ولی G6 به دلیل نبود دامنه، داده رسمی، هاست یا تأیید کارفرما BLOCKED بماند. اهداف میدانی CWV و پایش Search Console بعد از انتشار ارزیابی می‌شوند. اگر فاز استاتیک فقط تحویل شود و انتشار عمومی پس از WordPress باشد، G6 در موعد انتشار واقعی اجرا خواهد شد و مهاجرت خود نیازمند Gate مستقل است.

### Definition of Ready

- نیازمندی، صفحه/کامپوننت، priority، AC و dependencies مشخص؛ داده و fixture لازم؛ ریسک و طرح تغییر محدود.
- سورس جاری بررسی شده، فایل‌های مرتبط و تصمیم ابزار/ADR مشخص و تأیید صریح اجرای task اخذ شده است.
- معیارهای مبهم یا متعارض قبل از توسعه حل شوند؛ هیچ تصمیم باز به‌طور ضمنی مصوب نیست.

### Definition of Done هر task

- [ ] Scope و diff تأیید شده؛ هیچ تغییر نامرتبط یا package جدید بدون مجوز.
- [ ] Build موفق؛ AC مرتبط با شواهد PASS و review کامل.
- [ ] HTML/Console/Broken links، responsive/RTL، WCAG، SEO و عملکرد در حد اثر task بررسی شده.
- [ ] Regression مصرف‌کنندگان و مسیرهای حیاتی انجام شده؛ defect policy رعایت شده.
- [ ] commit و تغییرات قابل بازگشت، محدودیت‌ها و تصمیمات باز ثبت شده‌اند.
- [ ] تأیید QA و مالک پذیرش برای بخش مرتبط ثبت شده است.

### Gate انتشار و پایش

- [ ] دامنه، HTTPS، host ترجیحی، base path و URL نهایی تأیید.
- [ ] تمام خودرو/قیمت/عرضه/طرح فروش/خبر/شرکت/تماس/Privacy واقعی و توسط مالک محتوا تأیید.
- [ ] inventory و crawl، 200/404/redirect، metadata و schema، sitemap XML، robots، indexability و OG بررسی.
- [ ] هیچ fixture، secret، لینک شکسته، فرم واقعی یا tracking غیرمجاز منتشر نشده.
- [ ] نسخه Build مورد تأیید و برنامه rollback به نسخه سالم قبلی ثبت شده؛ smoke پس از deploy و در صورت شکست rollback/توقف انتشار.
- [ ] آماده‌سازی Search Console و دسترسی مالک؛ پس از انتشار ارسال sitemap، URL inspection و پایش crawl/404/CWV طبق برنامه. Analytics فقط پس از بررسی و مجوز.
- [ ] مسئول بازبینی قیمت/وضعیت فروش و تاریخ انقضا مشخص؛ منبع حقیقت داده رسمی.
- [ ] کارفرما/مالک محصول به‌صراحت مجوز انتشار داده؛ نتیجه Gate از تحویل قالب جدا ثبت شده.

## 12. مستند شواهد و گزارش آزمون (QA Evidence)

نقش‌های پیشنهادی اجرایی (نه انتصاب اشخاص): Developer اجرای Build و اصلاح؛ QA اجرا/Retest و نگهداری شواهد؛ SEO Reviewer بررسی crawl/metadata/Schema؛ Content Owner و فروش تأیید صحت داده؛ Release Owner کنترل Hosting/rollback؛ Product Owner یا نماینده مجاز کارفرما sign-off و تصویب استثنای غیرحیاتی. یک فرد می‌تواند چند نقش داشته باشد اما تأیید مستقل و مسئولیت روشن ضروری است.

### Test Case Record

| Field | Value |
|---|---|
| Test ID / Run ID | QA-xx-yy / instance |
| Requirement IDs | FR/NFR/AC-PG/CMP-QA/SEO-AC/... |
| Gate / Priority | Gx / P0 یا P1 |
| Template / Component / URL | PG-xx / CMP ID / URL |
| Build / Commit / environment | ثبت نسخه و host |
| Device / Browser / OS / Viewport | ثبت دقیق |
| Preconditions / Fixture | داده و وضعیت اولیه، JS/cache/network |
| Steps | مراحل قابل تکرار |
| Expected | معیار مصوب |
| Actual | نتیجه واقعی، بدون حدس |
| Status | NOT RUN |
| Evidence | مسیر گزارش/تصویر/ویدئو/HTTP/HAR با حذف داده حساس |
| Defect ID / Severity | در صورت FAIL |
| Executed by / Timestamp | نام و زمان |
| Retest / Reviewer | نتیجه جدید و مرجع |

### Defect Record

| ID | Test/URL/Build | Severity | Expected vs Actual | Repro steps | Evidence | Owner | Status | Fix/Retest |
|---|---|---|---|---|---|---|---|---|
| — | — | — | — | — | — | — | — | — |

### Exception Record

| ID | Criterion | Measured result / deviation | Impact & justification | Mitigation / due date | Approver / date | Disposition |
|---|---|---|---|---|---|---|
| — | — | — | — | — | — | — |

استثنا نباید به PASS ساختگی تبدیل شود؛ در صورت تغییر معیار مصوب، Change Request و نسخه سند ثبت شود. موارد غیرقابل اعمال، پوشش ناقص و داده میدانی ناکافی نیز صریح گزارش شوند.

### Release Sign-off

| Gate | Required tests | PASS | FAIL | BLOCKED | NOT RUN | N/A approved | Defects S0/S1/S2/S3/S4 | Decision / Approver |
|---|---|---|---|---|---|---|---|---|
| G1 | Pending | — | — | — | — | — | — | NOT RUN |
| G2 | Pending | — | — | — | — | — | — | NOT RUN |
| G3 | Pending | — | — | — | — | — | — | NOT RUN |
| G4 | Pending | — | — | — | — | — | — | NOT RUN |
| G5 | Pending | — | — | — | — | — | — | NOT RUN |
| G6 | Pending | — | — | — | — | — | — | NOT RUN |

شمارنده‌ها بعد از ساخت inventory واقعی test instances پر می‌شوند؛ درصد Pass تنها با denominator معتبر و تفکیک N/A/Blocked. Gate تصمیم Yes/No مستقل از درصد است. امضای QA، توسعه، مالک محتوا/SEO در حوزه خود و مالک نهایی انتشار با تاریخ و نسخه Build ثبت شود.

## 13. Traceability Matrix — حفظ شناسه‌های مستندات قبلی

شناسه‌های اصلی زیر برای ردیابی گزارش‌ها باقی می‌مانند. جدول‌های بخش 6 و 7 معیارهای مستقل component، page، homepage و journey را پوشش می‌دهند. جدول‌های این بخش تکمیل ماتریس منابع هستند؛ در تمام موارد روش و شواهد آزمون مطابق دسته‌های بخش 5 و سند مبنا است. هیچ شناسه قبلی با QA-xx-yy جایگزین نمی‌شود.
### 13.1 PRD Functional Requirements

| ID | Requirement | Priority / Effort | Original status | Expected |
|---|---|---|---|---|
| FR-01 | Header، Footer و ناوبری مشترک | P0/L | مصوب | لینک‌های واقعی، مسیر فعال مشخص، دسترسی کیبورد و fallback بدون JS؛ بدون لینک خارج Scope |
| FR-02 | Homepage معرف شرکت، خودرو، فروش و اعتماد | P0/M | مصوب | ۱۱ بخش HP-01…HP-11 و CTAها مطابق v1.1؛ همه مقاصد واقعی |
| FR-03 | فهرست چندبرندی خودروهای سواری | P0/M | مصوب | کارت هر مدل واقعی و لینک Detail؛ افزودن برند محدودیت مصنوعی نداشته باشد |
| FR-04 | فیلتر برند، بدنه و پیشرانه در Frontend | P0/M | مصوب | هر سه محور و ترکیب آنها، Reset، نتیجه خالی و fallback بدون JS تست شود |
| FR-05 | وضعیت عرضه مدل | P0/L | اصل مصوب؛ مقادیر باز | وضعیت همسان در همه صفحات؛ نامشخص معادل موجود یا ناموجود نیست |
| FR-06 | صفحه مستقل با هویت و معرفی خودرو | P0/M | مصوب | برند/مدل/نسخه و محتوای اصلی در HTML، H1 و لینک معتبر |
| FR-07 | قیمت معتبر یا استعلام | P0/L | مصوب؛ سیاست قیمت باز | مبلغ/واحد/نوع قیمت درست یا استعلام؛ قیمت خالی صفر نشود |
| FR-08 | مشخصات فنی و امکانات | P0/M | مصوب | داده رسمی همان نسخه، واحد درست، بدون مقدار ساختگی |
| FR-09 | گالری داخل صفحه خودرو | P0/M | مصوب | تصویر معتبر، کنترل قابل دسترس، حفظ نسبت و fallback |
| FR-10 | کاتالوگ PDF / ویدئو | P3/L–M | اختیاری | فقط در صورت فایل مجاز و تأیید؛ بدون لینک خراب؛ متن اصلی در HTML |
| FR-11 | فهرست مستقل طرح‌های فروش | P0/M | مصوب | وضعیت و تاریخ معتبر؛ تمایز عدم طرح با عدم اطلاع |
| FR-12 | جزئیات شرایط فروش | P0/M | مصوب | متن شرایط، مدل، قیمت/استعلام، وضعیت و CTA معتبر؛ PDF تنها منبع محتوا نباشد |
| FR-13 | ارتباط خودرو ↔ طرح فروش و محتوای مرتبط | P0/M فروش؛ P1 خبر | اصل مصوب | روابط صحیح، بدون لینک نامرتبط؛ ورود مستقیم به Detail بدون بن‌بست |
| FR-14 | چرخه اعتبار طرح فروش | P0/M | پیشنهاد | منقضی/متوقف/نامشخص با CTA ثبت‌نام فعال نمایش داده نشود |
| FR-15 | CTAهای تماس، استعلام و درخواست خرید | P0/L | اصل مصوب | مقصد و مدل/طرح مرتبط؛ حداقل یک کانال واقعی تماس؛ بدون انتقال داده شخصی |
| FR-16 | اطلاعات دفتر مرکزی و کانال ارتباط | P0/L | مصوب | تلفن معتبر، نشانی، ساعات تأییدشده، مسیریابی و کانال‌های مجاز |
| FR-17 | Purchase Inquiry نمایشی، اعتبارسنجی محلی | P0/M | مصوب؛ فیلدها باز | عدم ارسال/ذخیره، پیام شفاف قبل از تعامل، عدم موفقیت جعلی |
| FR-18 | معرفی رسمی شرکت | P0/L | مصوب | نام/هویت و حوزه فعالیت معتبر؛ بدون ادعاهای غیرمستند؛ Contact |
| FR-19 | فهرست و جزئیات اخبار/مقالات | P1/M | مصوب | تاریخ/منبع/عنوان/متن و URL مستقل؛ محتوای اصیل؛ تمایز از بخشنامه فروش |
| FR-20 | خدمات پس از فروش | P1/M | مصوب | دامنه و روش دریافت واقعی خدمات، کانال تماس؛ بدون رزرو ساختگی |
| FR-21 | FAQ عمومی | P1/L | مصوب | پاسخ معتبر و قابل دسترس، پیوند مرتبط؛ FAQ مدل فقط در صورت نیاز و تأیید |
| FR-22 | Privacy Policy | P1/L | مصوب | متن مطابق رفتار واقعی سایت و تأیید مسئول؛ بدون ادعای حقوقی ساختگی |
| FR-23 | 404 | P0/L | مصوب | بازیابی از مسیر نامعتبر، لینک خانه/خودرو؛ HTTP 404 واقعی در میزبان |
| FR-24 | Mobile Sticky CTA روی Homepage | P0/M | طرح ۵ مصوب | نمایش فقط در موبایل Homepage، دو CTA صحیح، safe-area، عدم پوشاندن محتوا یا فوکوس |

یادداشت: وضعیت تاریخی پیشنهاد/باز در FRها به همان شکل برای traceability نقل شده؛ تصمیمات مصوب جدیدتر PS/CMP/FE و SEO جزئیات را تثبیت می‌کنند. موارد واقعاً باز حفظ شوند. FR-10 اختیاری است؛ فقط در صورت تأیید و وجود فایل، معیار مربوط اجرا شود.

### 13.2 PRD Non-Functional Requirements

| ID | Requirement | Priority | Expected |
|---|---|---|---|
| NFR-01 | Semantic HTML، Mobile First و RTL | P0 | lang=fa، dir=rtl، H1 و landmarks درست؛ بدون سرریز افقی ناخواسته |
| NFR-02 | Progressive Enhancement و Crawlability | P0 | عنوان، متن، کارت، مشخصات، قیمت/وضعیت و لینک HTML بدون JS قابل استفاده |
| NFR-03 | Metadata و OG | P0 | Title/Description معنی‌دار و اختصاصی برای صفحات قابل Index؛ OG معتبر |
| NFR-04 | Canonical، robots، sitemap و Duplicate Control | P0 | URL نهایی، status درست، عدم ایندکس staging، sitemap فقط canonicalهای مجاز |
| NFR-05 | Structured Data | P0 | JSON-LD متناسب با نوع صفحه و داده واقعی؛ Validate و بررسی دستی |
| NFR-06 | URL خوانا، Breadcrumb و Internal Links | P0 | روابط صحیح، بدون Broken Link بحرانی یا صفحات محتوایی orphan |
| NFR-07 | تصاویر responsive و رسانه بهینه | P0 | نسبت صحیح، Alt، ابعاد، srcset/sizes در صورت نیاز؛ LCP غیر Lazy |
| NFR-08 | Performance و کاهش Complexity | P0 | ارزیابی اهداف بخش 9.2 روی Build تولیدی؛ تصمیم مستند درباره انحراف |
| NFR-09 | WCAG 2.2 AA | P0 | هدف Accessibility ≥95 همراه آزمون دستی؛ Keyboard، Focus، Contrast، Form و Zoom |
| NFR-10 | کیفیت و یکپارچگی داده | P0 | منبع/واحد/نسخه/قیمت/وضعیت/تاریخ‌ها بازبینی، بدون داده ساختگی |
| NFR-11 | Static Build و نگهداری | P0 | HTML5، Tailwind v4، Vanilla JS، Git؛ Build موفق؛ کامپوننت مشترک |
| NFR-12 | Compatibility و Regression | P0 | تست چهار مرورگر، viewport و سناریوهای قالب‌ها؛ بدون خطای عملکردی |
| NFR-13 | Image SEO و آمادگی Discover | P1 | تصویر مجاز و ترجیحاً ≥1200px برای مقاله، metadata معتبر و بدون وعده رتبه |
| NFR-14 | عدم جمع‌آوری یا انتقال ناخواسته داده | P0 | Network/Storage/URL Test فرم؛ بدون Tracking یا ارسال واقعی غیرمجاز |

### 13.3 Sitemap Acceptance Criteria

- [ ] SM-01: ۱۴ قالب مصوب با ID و Priority مشابه PRD پوشش داده شوند.
- [ ] SM-02: تمام URLهای محتوایی از قرارداد slug، trailing slash و یکتایی پیروی کنند؛ URLهای Detail مطابق محتوای واقعی ساخته شوند.
- [ ] SM-03: Header و Footer و CTAها به مقصدهای واقعی لینک شوند؛ Broken Link و Orphan Page در مسیرهای انتشار وجود نداشته باشد.
- [ ] SM-04: Breadcrumb صفحات داخلی ساختار صحیح داشته باشد و با مسیر واقعی همخوان باشد.
- [ ] SM-05: ورود مستقیم به Listing، Detail و Inquiry در میزبان Production و Refresh درست کار کند.
- [ ] SM-06: سه محور فیلتر، پیش‌فیلتر برند، Reset، مقادیر نامعتبر و fallback بدون JS بررسی شوند.
- [ ] SM-07: انتقال مدل/طرح معتبر، حالت نامعتبر و طرح منقضی بررسی شود؛ فرم دمو داده‌ای ارسال یا ذخیره نکند.
- [ ] SM-08: canonical، noindex، XML Sitemap و سیاست محیط‌ها طبق وضعیت Page Registry بررسی شوند.
- [ ] SM-09: URL ناموجود HTTP 404 واقعی داشته باشد؛ Redirect Loop و Soft 404 به Homepage رخ ندهد.
- [ ] SM-10: حذف واقعی صفحات خارج Scope، صحت لینک دکمه‌های Homepage و سازگاری با User Journey تأیید شود.
- [ ] SM-11: دامنه و مسیرهای نهایی، داده واقعی و شرایط انتشار قبل از Production مصوب و تست شوند.
### 13.4 SEO Acceptance Criteria

| ID | Expected | Evidence | Priority |
|---|---|---|---|
| SEO-AC-01 | تمام 14 قالب بررسی شوند | inventory + گزارش QA | P0 |
| SEO-AC-02 | Title/Description اختصاصی، H1 و HTML معنایی | crawl + HTML validation | P0 |
| SEO-AC-03 | محتوای اصلی و لینک‌ها بدون JS | مشاهده HTML Build و مرورگر | P0 |
| SEO-AC-04 | canonical مطلق و همسو با URL نهایی | crawl + HTTP check | P0 |
| SEO-AC-05 | فرم و حالت‌های آن noindex، خارج sitemap | HTML + sitemap | P0 |
| SEO-AC-06 | فیلترها بدون صفحات SEO مستقل و canonical پایه | تست ترکیب و لینک‌ها | P0 |
| SEO-AC-07 | robots و sitemap نهایی معتبر | HTTP + XML validation | P0 |
| SEO-AC-08 | 404 واقعی و redirect بدون chain/loop | HTTP status test | P0 |
| SEO-AC-09 | صفر لینک داخلی شکسته و orphan هدف | crawl inventory | P0 |
| SEO-AC-10 | JSON-LD واقعی و بدون خطای مؤثر | validator + Rich Results Test | P0 |
| SEO-AC-11 | تصاویر responsive، alt و ابعاد؛ LCP غیرlazy | HTML + network trace | P0 |
| SEO-AC-12 | اهداف Lighthouse/CWV بررسی و ثبت شوند | سه اجرای موبایل + داده میدانی پس از انتشار | P0 |
| SEO-AC-13 | RTL، موبایل، کیبورد و عدم پوشش محتوا | تست دستی و خودکار | P0 |
| SEO-AC-14 | وضعیت فروش، قیمت و CTA واقعی | بازبینی واحد فروش | P0 |
| SEO-AC-15 | محیط staging محافظت و Production بدون noindex ناخواسته | access + headers/meta | P0 |
| SEO-AC-16 | OG معتبر و قابل دریافت | HTML + preview | P0 |
| SEO-AC-17 | مقاله و تصویر Discover مطابق استاندارد | content QA | P1 |
| SEO-AC-18 | اطلاعات برند/دفتر مرکزی و حریم خصوصی واقعی | تأیید کارفرما | P1؛ اطلاعات حیاتی تماس P0 |
| SEO-AC-19 | Search Console آماده و برنامه پایش ثبت | چک‌لیست استقرار | P1 |

### 13.5 Frontend Acceptance Criteria

| ID | Expected | Evidence |
|---|---|---|
| FE-AC-01 | ۱۴ قالب در Build و مسیر nested صحیح | inventory dist و HTTP |
| FE-AC-02 | HTML معتبر، H1 و لینک واقعی، بدون Console error | validator و مرورگر |
| FE-AC-03 | منبع واحد اجزای مشترک، بدون runtime include | review سورس و HTML خروجی |
| FE-AC-04 | محتوا و ناوبری پایه بدون JS | تست JS disabled |
| FE-AC-05 | فیلتر، reset، Back/Forward و Showcase همگام | سناریوهای PRD |
| FE-AC-06 | RTL، responsive، zoom و Sticky CTA بدون پوشش | ماتریس viewport و دستگاه |
| FE-AC-07 | keyboard، focus، contrast و screen reader | QA دستی و خودکار |
| FE-AC-08 | فرم بدون ارسال/ذخیره حتی بدون JS | Network/Storage و Enter |
| FE-AC-09 | metadata/schema/canonical/index صحیح | SEO QA و crawl |
| FE-AC-10 | تصاویر responsive، alt و LCP غیرlazy | HTML و network |
| FE-AC-11 | بودجه و اهداف عملکرد اندازه‌گیری شده | گزارش سه اجرای موبایل |
| FE-AC-12 | مرورگرهای هدف و regression | ماتریس تست |
| FE-AC-13 | بدون پکیج یا قابلیت خارج Scope؛ آماده مهاجرت | diff و review |
| FE-AC-14 | داده معتبر، لینک بدون شکست، 404 واقعی | content sign-off و HTTP |

### 13.6 ارجاع متقاطع دسته‌ها به مراجع

| دسته | Requirement references |
|---|---|
| AC-01/02 | FR-01…24، NFR-11، SM-01/05/10، FE-AC-01/03/13، ARCH §20 |
| AC-03/04/05 | NFR-01/02/11، FE-AC-02/04/05، CMP-QA-01/06/08، SM-06 |
| AC-06/07 | CMP-QA-01…14، AC-PG01…14، HOMEPAGE_SPEC:AC-01…18، UJ-AC-01…13 |
| AC-08/09/10 | NFR-01/09، FE-AC-06/07، CMP-QA-04/05، SEO-AC-13 |
| AC-11/12 | NFR-03…06/13، SEO-AC-01…10/15…19، SM-02…04/08/09، FE-AC-09 |
| AC-13/14 | NFR-07…09/12، FE-AC-10…12، CMP-QA-11/12، SEO-AC-11/12 |
| AC-15/17 | FR-17، NFR-14، FE-AC-08، CMP-QA-09، SM-07 |
| AC-16 | FR-05/07/08/14/16/18…22، NFR-10، CMP-QA-07، SEO-AC-14/17/18 |
| AC-18 | FE-AC-13، CMP-QA-14، ARCH §18/20، PS-D19 |
| AC-19/20 | FE-AC-12/14، CMP-QA-02/13، SM-11، ARCH §17/20، SEO §24 |

## 14. وابستگی‌ها، تصمیمات باز و کنترل تغییر

| وابستگی / ریسک | اثر و کنترل |
|---|---|
| روش Build-time includes و MPA input | قبل از شروع تغییر Build، نمونه محدود و ADR مصوب؛ G1 هنوز اجرا نشده |
| نسخه‌های هدف مرورگر، دستگاه واقعی و ابزار QA | تأیید نسخه/ابزار پیش از نصب؛ محدودیت پوشش BLOCKED و گزارش شود |
| فونت Vazirmatn WOFF2 و مجوز، radius/type scale و آیکن | بررسی asset و مرجع مصوب؛ عدم تعریف هویت جدید؛ library جدید فقط با اجازه |
| طراحی داخلی و مرجع Homepage Figma | مقایسه فقط پس از مرجع تأییدشده؛ این سند هیچ طراحی تولید نمی‌کند |
| دامنه، هاست، DNS/TLS و base path | مانع G6 و اعتبارسنجی canonical/HTTP/sitemap واقعی |
| داده خودرو/تیپ/قیمت، بخشنامه فروش و تصاویر | تأیید منبع، تاریخ، حق استفاده، مسئول به‌روزرسانی؛ مانع انتشار محتوای مربوط |
| هویت شرکت، تلفن، خدمات و Privacy | تأیید کارفرما و مسئول ذی‌ربط؛ عدم جعل اطلاعات و ادعای حقوقی |
| Search Console و Analytics | آماده‌سازی و برنامه پایش؛ Analytics بدون مجوز فعال نشود |
| Core Web Vitals میدانی | بعد از انتشار و داده کافی؛ قبل از آن عدم ادعای Pass |
| Git جاری و اختلاف Snapshot | قبل از اجرای واقعی سورس جاری بازبینی شود؛ نتیجه QA فعلی وجود ندارد |
| مهاجرت WordPress | مدل Theme/CPT/Taxonomy، ابزار metadata، فرم واقعی و امنیت در فاز دوم با تصمیم مستقل |

این سند برای پذیرش است، نه برنامه پیاده‌سازی یا تخصیص افراد. شناسه‌های QA-xx-yy و قالب ثبت شواهد جزئیات تدوینی همین سند هستند؛ تغییر نیازمندی، بودجه، اولویت، ابزار یا Scope به Change Request و تأیید صریح نیاز دارد. قبل از اجرای تغییر سورس، فایل‌های مرتبط، ریسک و وابستگی توضیح داده و تأیید دریافت شود.

## 15. تاریخچه و مرحله بعد

| Version | Date | Change |
|---|---|---|
| 1.0 | 2026-12-29 | ثبت QA-D01…QA-D20؛ کاتالوگ آزمون، ردیابی ۱۴ قالب و مراجع، پروتکل QA و Release Gates |

مرحله بعد: DEVELOPMENT_PLAN.md، سپس TASK_BACKLOG.md، AGENTS.md و README.md پس از تأیید مراحل مربوط.

در این مرحله فقط این فایل ایجاد شده است. هیچ سورس یا سایر مستندات تغییر نکرده، هیچ پکیجی نصب نشده، طراحی بصری انجام نشده و هیچ آزمون اجرایی، Build، Lighthouse، ممیزی زنده یا تست میزبان انجام نشده است. وضعیت واقعی تمام آزمون‌ها NOT RUN است.

