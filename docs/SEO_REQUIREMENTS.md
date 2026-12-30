# SEO_REQUIREMENTS — الزامات سئوی وب‌سایت پاژن خودرو

| مشخصات | مقدار |
|---|---|
| Version | 1.0 |
| Date | 2026-12-29 |
| Status | Approved decisions / Phase 1 requirements |
| Product | Pazan Khodro Corporate Website |
| Scope | Static HTML, Persian RTL, passenger vehicles |
| Dependencies | PROJECT_SCOPE.md v1.0, PRD-v1.0.md, SITEMAP.md v1.0, HOMEPAGE_SPEC-v1.1.md, USER_JOURNEY.md |

این سند قرارداد نیازمندی و پذیرش SEO است؛ مجوز تغییر سورس، نصب ابزار، انتشار، Tracking یا توسعه Backend نیست. تصمیمات هشت‌گانه مصوب‌اند؛ جزئیات اجرایی جدید این سند معیار پیشنهادی برای تحقق آن‌ها هستند و تغییر معماری نیازمند تأیید مستقل است. هیچ نتیجه تست یا رتبه گوگل در این سند ادعا نمی‌شود.

## 1. SEO Strategy

هدف تجاری: جذب ورودی مرتبط با خودروهای قابل عرضه و شرایط فروش و هدایت کاربر به تماس معتبر یا مسیر درخواست خرید. رتبه و ترافیک بدون ارتباط با محصول، هدف مستقل نیستند. اولویت P0 برای خودرو، فروش و زیرساخت فنی؛ P1 برای اخبار، Discover و توسعه اعتبار برند. الزامات فنی عمومی P0 بر تمام قالب‌های منتشرشده، از جمله P1، اعمال می‌شوند. جستجو P2 و صفحات مستقل برند، تیپ و فیلتر خارج از فاز اول‌اند.

| ID | تصمیم مصوب |
|---|---|
| SEO-D01 | تمرکز اصلی بر خودروها و شرایط فروش |
| SEO-D02 | آماده‌سازی Discover از فاز اول |
| SEO-D03 | حفظ فروش منقضی در صورت ارزش محتوایی |
| SEO-D04 | عدم ایجاد صفحات مستقل برند، تیپ و ترکیب فیلترها |
| SEO-D05 | Structured Data با JSON-LD |
| SEO-D06 | QA سئو برای تمام قالب‌ها قبل از انتشار |
| SEO-D07 | آمادگی Search Console و بررسی Analytics پس از انتشار |
| SEO-D08 | robots.txt و sitemap.xml نهایی پس از تأیید دامنه |

## 2. Search Intent & Keyword Mapping

| Intent | نمونه الگوی عبارت (فرضیه، نه داده حجم جستجو) | مقصد |
|---|---|---|
| Navigational | پاژن خودرو | Homepage |
| Commercial investigation | مشخصات [برند مدل]، امکانات [مدل] | Vehicle Detail |
| Commercial | خودروهای وارداتی پاژن خودرو | Vehicles Listing |
| Transactional | شرایط فروش [مدل]، ثبت نام [مدل] | Sale Detail / Sales Listing متناسب با قصد |
| Informational | خبر عرضه [مدل]، راهنمای خودرو | News Detail |
| Support | خدمات پاژن خودرو | Services / FAQ |
| Local / contact | شماره تماس پاژن خودرو | Contact |

برای هر URL یک موضوع و قصد اصلی، عبارت‌های طبیعی مکمل، H1، Title و مقصد CTA در Content Inventory ثبت شود. صفحه خودرو مالک اطلاعات پایدار مدل و صفحه فروش مالک اطلاعات طرح مشخص است. مقاله نباید نسخه تکراری صفحه خودرو باشد. تحقیق کلمات کلیدی واقعی، حجم، رقابت و خط پایه پس از دریافت فهرست محصولات و داده معتبر انجام می‌شود. از صفحات doorway، Keyword Stuffing و ادعای قیمت/موجودی غیرواقعی اجتناب شود.

## 3. URL Structure & Page SEO Matrix

قرارداد SITEMAP مرجع است: حروف انگلیسی کوچک، slug خوانا با خط تیره، بدون تاریخ غیرضروری یا شناسه تصادفی؛ مسیرهای دایرکتوری با trailing slash و استثنای 404.html. الگوی slug: `^[a-z0-9]+(?:-[a-z0-9]+)*$`. تغییر slug منتشرشده نیازمند redirect و به‌روزرسانی لینک‌هاست.

| ID | مسیر | اولویت قالب | Index policy | Schema پیشنهادی مشروط به داده |
|---|---|---|---|---|
| PG01 | `/` | P0 | Index | Organization, WebSite |
| PG02 | `/vehicles/` | P0 | Index | ItemList |
| PG03 | `/vehicles/{brand-model}/` | P0 | Index | Vehicle یا Product, BreadcrumbList |
| PG04 | `/sales/` | P0 | Index | ItemList, BreadcrumbList |
| PG05 | `/sales/{slug}/` | P0 | مشروط به ارزش و اعتبار | WebPage, Offer در صورت انطباق واقعی, BreadcrumbList |
| PG06 | `/about/` | P0 | Index | AboutPage, Organization reference |
| PG07 | `/contact/` | P0 | Index | ContactPage, Organization reference |
| PG08 | `/purchase-inquiry/` | P0 | Noindex تمام حالت‌ها | بدون Schema تجاری اجباری |
| PG09 | `/404.html` | P0 | HTTP 404، خارج از Index | ندارد |
| PG10 | `/news/` | P1 | Index | ItemList, BreadcrumbList |
| PG11 | `/news/{slug}/` | P1 | Index | Article یا NewsArticle, BreadcrumbList |
| PG12 | `/services/` | P1 | Index | Service در صورت انطباق, BreadcrumbList |
| PG13 | `/faq/` | P1 | مشروط به محتوای مفید | FAQPage اختیاری، بدون انتظار Rich Result |
| PG14 | `/privacy-policy/` | P1 | مشروط به محتوای واقعی | WebPage |

Index در جدول به معنی مجاز بودن و هدف پروژه است، نه تضمین ایندکس گوگل. صفحات ناقص یا نمونه منتشر نشوند یا در صورت ضرورت noindex باشند. BreadcrumbList در صفحات داخلی دارای breadcrumb واقعی قابل استفاده است. ماتریس Schema الزام به درج همه انواع نیست.

## 4. Crawlability & Indexability

- HTML خروجی Build باید بدون JS شامل محتوای اصلی، H1، مشخصات، لینک‌ها و metadata باشد. ناوبری اصلی با `a href` واقعی، نه onclick تنها.
- صفحات هدف از مسیرهای داخلی قابل کشف باشند؛ هیچ صفحه هدف orphan نباشد. CSS/JS و رسانه ضروری برای رندر Googlebot مسدود نشوند.
- محیط Development/Staging با کنترل دسترسی یا احراز هویت محافظت شود؛ noindex دفاع تکمیلی است. robots.txt به تنهایی مانع ایندکس نیست.
- Purchase Inquiry و تمام پارامترهای آن: meta robots noindex، قابل Crawl برای مشاهده دستور، خارج sitemap؛ داده شخصی در URL ممنوع.
- فیلترهای `brand`, `body`, `powertrain`: یک مقدار در هر محور، ترکیب AND؛ فهرست پایه HTML، canonical به `/vehicles/`، خارج sitemap و بدون تولید انبوه لینک ترکیبی. canonical صرفاً سیگنال است و تضمین حذف URL پارامتری نیست. در صورت مشاهده ایندکس ناخواسته، سیاست تکمیلی پس از بررسی Search Console تعیین شود.
- حالت بدون نتیجه فیلتر پیام واقعی و reset داشته باشد؛ با صفحه 404 اشتباه نشود. slug ناموجود واقعی باید HTTP 404 باشد.

## 5. Metadata Standards

هر صفحه منتشرشده Title و Description اختصاصی، UTF-8، viewport و `lang="fa" dir="rtl"` داشته باشد. Title دقیق و مختصر؛ Description خلاصه مفید بدون وعده ساختگی. محدودیت کاراکتر قطعی وجود ندارد؛ نمایش در SERP و موبایل بررسی شود. Google ممکن است عنوان یا snippet دیگری انتخاب کند. meta keywords لازم نیست.

| قالب | الگوی پیشنهادی Title |
|---|---|
| Homepage | پاژن خودرو \| معرفی خودروهای وارداتی و شرایط فروش |
| Vehicle Listing | خودروهای وارداتی پاژن خودرو |
| Vehicle Detail | [برند مدل]؛ مشخصات فنی و شرایط عرضه \| پاژن خودرو |
| Sales Listing | شرایط فروش خودرو \| پاژن خودرو |
| Sale Detail | شرایط فروش [مدل] – [عنوان متمایز طرح] \| پاژن خودرو |
| News Listing | اخبار و مقالات خودرو \| پاژن خودرو |
| News Detail | [عنوان دقیق مقاله] \| پاژن خودرو |
| سایر | [موضوع اختصاصی صفحه] \| پاژن خودرو |

Description پیشنهادی Homepage مطابق Spec: «با خودروهای قابل عرضه پاژن خودرو، مشخصات فنی، شرایط فروش و راه‌های ارتباط با کارشناسان آشنا شوید.»

Open Graph: `og:title`, `og:description`, `og:type`, `og:url`, `og:image`, `og:image:alt` و locale `fa_IR` متناسب با صفحه. URL و تصویر مطلق و معتبر در Production. نوع article فقط برای مقاله واقعی؛ تصویر شاخص اختصاصی در صورت وجود. OG جایگزین canonical یا Title نیست. پیش‌نمایش اشتراک‌گذاری تست شود.

## 6. Semantic HTML

یک H1 اصلی طبق استاندارد پروژه؛ H2/H3 بر اساس ساختار محتوا، نه اندازه ظاهری. `header`, `nav`, `main`, `article`, `section`, `footer` متناسب با معنا. جدول مشخصات با caption و th/scope مناسب؛ لینک توصیفی، alt معنادار و alt خالی برای تزئینی. محتوای مهم در تصویر یا Canvas محبوس نشود. تب‌ها و accordion با Progressive Enhancement و محتوای HTML قابل دسترس باشند. عدم وابستگی محتوای SEO به تعامل کاربر.

## 7. Structured Data (JSON-LD)

- JSON معتبر در `script type="application/ld+json"`؛ URL و @id پایدار پس از تعیین دامنه. Organization و WebSite در خانه و ارجاع به شناسه مشترک در صفحات مرتبط؛ اطلاعات شرکت، لوگو، تماس و sameAs فقط واقعی.
- Vehicle برای مشخصات واقعی خودرو؛ Product در صورت انطباق با مدل داده و مستندات Google. Vehicle از خانواده Product است؛ از دو موجودیت متناقض برای یک خودرو خودداری شود. brand، model، سال، پیشرانه و مشخصات فقط مطابق محتوای قابل مشاهده.
- Offer فقط برای پیشنهاد واقعی با قیمت، ارز، وضعیت و شرایط منطبق؛ قیمت نامعلوم یا استعلام با عدد صفر یا availability ساختگی مدل نشود. در صورت نبود داده لازم برای قابلیت Google، انتظار Rich Result حذف شود. ارز و واحد نمایش با داده ساختاریافته سازگار باشند؛ تومان کد ISO ارز نیست و تبدیل به IRR فقط با مقدار صحیح انجام شود.
- Article/NewsArticle: headline، image، datePublished، dateModified واقعی، author و publisher معتبر. BreadcrumbList منطبق با مسیر قابل مشاهده. ItemList منطبق با اقلام واقعی صفحه.
- AutoDealer فقط در صورت احراز نوع کسب‌وکار و اطلاعات مکان واقعی؛ عدم ایجاد شبکه نمایندگی فرضی. FAQPage فقط پرسش و پاسخ واقعی؛ سایت خودرویی عموماً واجد شرایط FAQ rich result گوگل نیست.
- SearchAction، Review، AggregateRating و اطلاعات فروش ساختگی ممنوع. هیچ Schema تضمین Rich Result نیست.
- اعتبارسنجی با Schema Markup Validator برای واژگان و Rich Results Test برای قابلیت‌های پشتیبانی‌شده Google؛ خطاهای مؤثر رفع و هشدارها مستند شوند.

## 8. Internal Linking & Breadcrumb

Homepage → Vehicles/Sales/News و موارد شاخص؛ Vehicles Listing → تمام خودروهای منتشرشده؛ Vehicle Detail ↔ Sale Detail مرتبط؛ News → خودرو یا فروش مرتبط در صورت ارتباط واقعی؛ صفحات تجاری → Contact/Purchase Inquiry. Header/Footer به صفحات مصوب لینک دهند. Breadcrumb داخلی با مسیر منطقی خانه ← فهرست ← جزئیات، آیتم جاری مشخص و بدون لینک شکسته. متن لینک طبیعی، نه تکرار مصنوعی کلمه کلیدی. CTA به noindex بودن فرم لطمه نمی‌زند. همه مسیرها در خروجی Build و بدون JS تست شوند.

## 9. Canonical Strategy

صفحات indexable دارای canonical مطلق، self-referencing و همسو با HTTPS، host، slash، sitemap و لینک داخلی باشند. فیلترها به فهرست پایه canonical شوند؛ پارامترهای صرفاً Tracking در صورت وجود به URL تمیز. canonical به URL خطادار، redirect، noindex یا محتوای نامرتبط ممنوع. فرم noindex نباید به صفحه نامرتبط canonical شود؛ canonical جایگزین noindex نیست. دامنه نمونه در خروجی انتشار ممنوع. Google ممکن است canonical دیگری انتخاب کند؛ بررسی پس از انتشار لازم است.

## 10. Robots.txt

فایل در ریشه host نهایی؛ سیاست Production باید Crawl منابع ضروری و صفحات هدف را مجاز کند. آدرس sitemap مطلق پس از تأیید دامنه درج شود. منع سراسری staging نباید به Production منتقل شود. صفحات noindex با robots.txt مسدود نشوند تا دستور قابل مشاهده باشد. robots.txt کنترل امنیت یا محرمانگی نیست. فایل نهایی و تنظیمات هاست در مرحله استقرار و پس از تأیید دامنه بررسی می‌شوند.

## 11. XML Sitemap

فقط URLهای canonical، indexable، HTTP 200 و محتوای واقعی؛ بدون فیلتر، فرم، 404، redirect، نمونه و noindex. lastmod فقط تغییر معنادار واقعی، نه تاریخ هر Build. XML UTF-8 و URL مطلق؛ escape صحیح. در صورت رشد بیش از محدودیت 50,000 URL یا 50MB غیر فشرده، تقسیم و sitemap index؛ در فاز فعلی ضرورت ندارد. ارسال در Search Console پس از انتشار. روش تولید در Architecture تعیین می‌شود.

## 12. Image SEO

نام فایل توصیفی انگلیسی، alt فارسی دقیق بدون keyword stuffing؛ تصاویر واقعی مدل و تیپ، بدون تغییر تناسب خودرو. WebP/AVIF برای عکس، SVG مناسب آیکن، PNG در صورت نیاز. width/height یا نسبت ابعاد برای CLS؛ srcset/sizes متناسب، فشرده‌سازی با کنترل کیفیت. تصویر اصلی LCP eager و در صورت نیاز fetchpriority high فقط برای منبع حیاتی؛ lazy برای تصاویر خارج viewport. تصویر مهم از URL پایدار و قابل Crawl؛ تصویر شاخص خبر ترجیحاً حداقل 1200px عرض. بودجه پیشنهادی Hero کمتر از 300KB طبق Homepage Spec، مشروط به کیفیت. تصویر OG معتبر و قابل دریافت باشد.

## 13. Core Web Vitals & Performance

| معیار | هدف |
|---|---|
| LCP | ≤ 2.5s |
| INP | ≤ 200ms |
| CLS | ≤ 0.1 |
| Lighthouse Performance | 90+ |
| Lighthouse Accessibility | 95+ |
| Lighthouse Best Practices | 95+ |
| Lighthouse SEO | 100 |

اهداف CWV در صدک 75 داده میدانی، موبایل و دسکتاپ جداگانه؛ نبود داده CrUX به معنی قبولی نیست. قبل انتشار، Lighthouse روی Build با تنظیم ثابت و حداقل سه اجرای موبایل و گزارش میانه؛ TBT شاخص آزمایشگاهی کمکی است نه معادل INP. مسیرهای خودرو، فروش و خبر نیز جدا تست شوند. CSS خروجی Tailwind بهینه، بدون CDN؛ JS محدود و defer/module مناسب؛ WOFF2، font-display مناسب و preload انتخابی؛ جلوگیری از long task، layout shift، ویدئوی خودکار Hero و اسکریپت غیرضروری. تست واقعی و ثبت شرایط آزمون لازم است.

## 14. Mobile SEO & Accessibility

محتوای موبایل و دسکتاپ معادل؛ metadata و schema یکسان؛ responsive RTL بدون اسکرول افقی ناخواسته. Sticky CTA صفحه اصلی طبق Spec، بدون پوشاندن محتوا یا فوکوس؛ منو و لینک‌ها با کیبورد قابل استفاده. عدم interstitial مزاحم. WCAG 2.2 AA هدف مستقل؛ تست دستی و خودکار، focus visible، contrast، reduced motion و فرم دارای label. Lighthouse به تنهایی اثبات انطباق نیست.

## 15. Redirect & HTTP Status

| وضعیت | پاسخ |
|---|---|
| صفحه معتبر | 200 |
| تغییر دائمی URL با معادل واقعی | 301 مستقیم |
| تغییر موقت واقعی | 302/307 متناسب |
| URL ناموجود | 404 واقعی با قالب بازیابی |
| حذف دائمی بدون جایگزین | 404 یا 410 |
| خطای سرور | 5xx واقعی |

HTTPS و host ترجیحی و slash یکپارچه؛ بدون chain/loop و redirect عمومی همه صفحات به خانه. قالب 404 نباید با 200 ارائه شود. تنظیمات HTTP وابسته به هاست است و صرف HTML آن را تضمین نمی‌کند. اگر دامنه جایگزین سایت موجود باشد، inventory URL و redirect mapping پیش از مهاجرت تهیه شود؛ مهاجرت فعلاً تأیید نشده است.

## 16. Vehicle SEO

هر مدل منتشرشده صفحه مستقل و محتوای متمایز: برند، مدل، سال در صورت تأیید، معرفی، مشخصات فنی، امکانات، تصاویر، وضعیت عرضه، قیمت واقعی یا استعلام، فروش مرتبط و تماس. تفاوت تیپ‌ها در همان صفحه در فاز اول، بدون ساخت URL مستقل. داده ناموجود با عدم اعلام مشخص شود؛ اطلاعات جعلی ممنوع. کاتالوگ PDF مکمل HTML است. صفحه مدل توقف عرضه‌شده در صورت ارزش اطلاعاتی می‌تواند با وضعیت روشن باقی بماند؛ تصمیم حذف/redirect موردی. هیچ ادعای موجودی یا قیمت از داده نمونه Figma استخراج نشود.

## 17. Sales SEO

صفحه هر طرح: مدل مرتبط، عنوان، وضعیت، تاریخ و مهلت واقعی، شرایط پرداخت/تحویل و محدودیت‌ها در صورت تأیید، متن HTML و منبع رسمی. PDF تنها منبع محتوا نباشد. طرح فعال یا آینده اعلام‌شده با محتوای معتبر indexable؛ طرح منقضی ارزشمند با برچسب پایان‌یافته، تاریخ و لینک طرح جاری/تماس حفظ شود. CTA ثبت‌نام نامعتبر و Offer فعال حذف/اصلاح شوند. طرح فاقد ارزش با معادل واقعی 301، بدون معادل 404/410؛ ناقص منتشر نشود یا noindex. فهرست فروش در نبود طرح فعال پیام صادقانه و مسیر تماس داشته باشد؛ نبود اطلاعات با نبود طرح یکی نیست.

## 18. News & Article SEO

عنوان دقیق، متن اصیل، نویسنده یا مسئول محتوای واقعی، تاریخ انتشار و تغییر معنادار، تصویر شاخص، منبع ادعا و لینک مرتبط. NewsArticle برای خبر واقعی و Article برای مقاله؛ تاریخ ماشین‌خوان ISO 8601 و نمایش فارسی سازگار. عدم تغییر صوری تاریخ برای تازگی. از انتشار خبر کپی یا ادعای تأییدنشده پرهیز شود. فهرست اخبار با لینک HTML قابل Crawl؛ صفحه‌بندی در صورت نیاز واقعی، با URL و لینک معتبر و canonical مستقل برای صفحات متمایز؛ جزئیات در Architecture.

## 19. Google Discover

آمادگی P1: محتوای indexable و منطبق با سیاست‌ها، تصویر باکیفیت حداقل 1200px عرض (ترجیح 16:9 در صورت مناسب بودن)، `max-image-preview:large` برای محتوای واجد شرایط، عنوان غیرکلیک‌بیتی، نویسنده/تاریخ و اعتبار منبع. تصویر لوگو به تنهایی شاخص مناسب نیست. AMP یا Schema خاص Discover الزامی نیست. Discover تضمین ورودی ندارد؛ گزارش آن در Search Console فقط در صورت رسیدن به آستانه داده نمایش داده می‌شود. تولید محتوای مستمر وابسته به مسئول محتواست، نه صرف قالب HTML.

## 20. Brand & Local SEO

نام رسمی، لوگو، نشانی دفتر مرکزی، تلفن، ساعات و کانال‌های واقعی در About/Contact/Footer هماهنگ باشند. لینک tel و مسیر‌یابی معتبر. هیچ صفحه شهر یا نمایندگی فرضی ایجاد نشود. Google Business Profile تنها در صورت احراز شرایط و امکان استفاده برای محل واقعی بررسی شود؛ ساخت پروفایل یا ثبت خارجی در Scope نیست. اطلاعات Organization/AutoDealer با محتوای واقعی منطبق باشد.

## 21. Content Quality & E-E-A-T

مسئول محتوا و بازبین فنی/فروش برای هر نوع محتوا تعیین شوند (نقش پیشنهادی، افراد هنوز تعیین نشده‌اند). اطلاعات فنی از مستندات سازنده/واردکننده و فروش از اعلام رسمی؛ ادعاهای خدمات، گارانتی و تحویل قابل اثبات. اطلاعات تماس و حریم خصوصی واقعی؛ فرم استاتیک بدون ارسال/ذخیره یا موفقیت جعلی. E-E-A-T چارچوب کیفیت است نه امتیاز عددی قابل تضمین. محتوای تکراری، placeholder، متن پنهان، خرید لینک و تولید انبوه صفحات کم‌ارزش ممنوع.

## 22. Search Console & Monitoring

پس از تعیین دامنه: مالکیت Search Console با روش مجاز (ترجیح Domain property در صورت دسترسی DNS)، ارسال sitemap، URL Inspection نمونه‌ها، بررسی Page Indexing، canonical انتخابی، CWV، گزارش Rich Results و خطاهای امنیتی/Manual Actions. بررسی پیشنهادی هفتگی در ماه اول و ماهانه پس از تثبیت؛ مالک و زمان‌بندی نهایی باز است.

| KPI | تعریف / منبع |
|---|---|
| Organic clicks / impressions | Search Console، تفکیک خودرو/فروش/خبر |
| CTR | clicks ÷ impressions در بازه یکسان |
| Index coverage | URLهای هدف ایندکس‌شده نسبت به inventory هدف؛ با توجه به تأخیر گزارش |
| Branded search | queryهای برند با محدودیت داده Search Console |
| Organic sessions | Analytics فقط در صورت تصویب و نصب |
| Contact click rate | نشست دارای کلیک تماس ÷ نشست واجد شرایط؛ نه تماس موفق |
| Qualified leads | داده مستقل واحد فروش، نه کلیک یا فرم استاتیک |
| CWV | CrUX/Search Console در صورت کفایت داده |

هدف عددی ترافیک و تبدیل بعد از baseline؛ Analytics، Tag Manager، event tracking و رضایت/حریم خصوصی نیازمند تأیید جداگانه‌اند. داده شخصی در URL یا رویداد ممنوع. رویدادهای پیشنهادی مطابق USER_JOURNEY، بدون نصب فعلی.

## 23. SEO Acceptance Criteria

تمام معیارها برای آزمون آینده‌اند؛ وضعیت فعلی Not tested. P0 مانع انتشار در صورت شکست الزامات ضروری؛ انحراف اهداف عملکردی نیازمند تحلیل و تأیید مستند، نه ادعای قبولی.

| ID | معیار | روش / شاهد | Priority |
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

گزارش QA شامل URL، قالب، build/commit، محیط، تاریخ، ابزار، expected/actual، شدت، شاهد و وضعیت اصلاح باشد. نمونه‌های هر قالب به همراه تمام URLهای قابل crawl و حالت‌های خاص بررسی شوند؛ QA قالب جایگزین QA محتوا نیست.

## 24. Pre-launch SEO Checklist

- [ ] دامنه، HTTPS، host ترجیحی و قرارداد URL تأیید شده‌اند.
- [ ] inventory محتوای واقعی، مالک محتوا و URLهای هدف مشخص‌اند.
- [ ] Build موفق؛ HTML خروجی بدون placeholder و لینک شکسته است.
- [ ] metadata، H1، canonical، OG، breadcrumb و JSON-LD بررسی شده‌اند.
- [ ] فرم، فیلتر، فروش منقضی و 404 طبق سیاست عمل می‌کنند.
- [ ] robots.txt و sitemap.xml نهایی روی host واقعی بررسی شده‌اند.
- [ ] staging محافظت شده و Production قابل crawl است.
- [ ] وضعیت HTTP، redirect و HTTPS تست شده‌اند.
- [ ] تصاویر، موبایل، RTL، Accessibility و Performance تست شده‌اند.
- [ ] نتایج Lighthouse و خطاها ثبت و موارد P0 تعیین تکلیف شده‌اند.
- [ ] Search Console آماده؛ پس از انتشار sitemap ارسال و URLهای نمونه بررسی شوند.
- [ ] Analytics بدون تأیید نصب نشده و برنامه پایش مشخص است.

## 25. وابستگی‌ها و تصمیمات باز

| مورد | اثر / اقدام |
|---|---|
| دامنه و هاست نهایی | blocker برای canonical، OG URL، sitemap، robots و تست HTTP نهایی |
| اطلاعات رسمی شرکت و خودروها | blocker انتشار صفحات دارای اطلاعات ناقص یا ادعای نامعتبر |
| داده واقعی فروش | تعیین وضعیت، Offer و آرشیو |
| معماری Build و اشتراک Head | در ARCHITECTURE.md؛ جلوگیری از تکرار و drift metadata |
| دسترسی DNS/Search Console | نیازمند مالک مجاز پس از تعیین دامنه |
| Analytics و حریم خصوصی | بررسی مستقل؛ بدون نصب فعلی |
| Keyword research و baseline | داده واقعی هنوز موجود نیست |
| مهاجرت احتمالی | نیازمند inventory و تأیید مستقل |

## 26. منابع مرجع فنی

پیوندهای مرجع برای مرحله پیاده‌سازی و اعتبارسنجی؛ در این مرحله بررسی زنده صفحات یا ممیزی سایت انجام نشده است.

- Google Search Central: https://developers.google.com/search/docs
- SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Canonical: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- Robots: https://developers.google.com/search/docs/crawling-indexing/robots/intro
- Sitemap: https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview
- Structured Data: https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
- Discover: https://developers.google.com/search/docs/appearance/google-discover
- Core Web Vitals: https://web.dev/articles/vitals
- Schema.org: https://schema.org/Vehicle
- Schema Validator: https://validator.schema.org/
- Rich Results Test: https://search.google.com/test/rich-results
- WCAG 2.2: https://www.w3.org/TR/WCAG22/

## 27. تاریخچه و مرحله بعد

| Version | Date | Change |
|---|---|---|
| 1.0 | 2026-12-29 | ثبت SEO-D01 تا SEO-D08، سیاست 14 قالب، معیار پذیرش و چک‌لیست انتشار |

مرحله بعد: ARCHITECTURE.md برای ساختار پوشه‌ها، قرارداد Build چندصفحه‌ای، اشتراک Head/Header/Footer، metadata و JSON-LD، مدیریت asset و URL و روش تولید sitemap. سپس مشخصات کامپوننت‌ها و صفحات. هیچ تغییر سورس در این مرحله انجام نشده است.
