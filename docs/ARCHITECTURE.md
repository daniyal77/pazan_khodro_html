# ARCHITECTURE — معماری فنی وب‌سایت پاژن خودرو

| مشخصه | مقدار |
|---|---|
| نسخه | 1.0 |
| تاریخ | 2026-12-29 |
| وضعیت | مصوب در سطح تصمیمات ARCH-D01 تا ARCH-D16؛ پیاده‌سازی نشده |
| پروژه | Pazan Khodro Corporate Website |
| معماری | WordPress-Ready Static HTML / Multi-Page Architecture |
| مسیر پیشنهادی در Repository | `docs/ARCHITECTURE.md` |

## 1. هدف و مبنای سند

تولید قالب شرکتی مستقل، سریع، قابل نگهداری، فارسی و RTL برای معرفی خودروهای سواری، شرایط فروش، خدمات، اخبار و مسیرهای تماس و درخواست خرید؛ سپس تبدیل همان قالب به Custom WordPress Theme. معماری باید هزینه بازنویسی Frontend در مهاجرت را کاهش دهد، نه اینکه از اکنون یک CMS یا Template Engine اختصاصی بسازد.

مراجع داخلی: `PROJECT_CONTEXT.md`، `PROJECT_SCOPE.md`، `PRD-v1.0.md`، `SITEMAP.md`، `SEO_REQUIREMENTS.md`، `HOMEPAGE_SPEC-v1.1.md`، `USER_JOURNEY.md` و `COMPETITOR_ANALYSIS.md`. قرارداد صفحات و محتوا تابع PRD و Sitemap و الزامات سئو تابع SEO Requirements است. نسخه 1.1 مشخصات Homepage بر نسخه قدیمی آن مقدم است. تصمیم جدید کارفرما درباره WordPress هدف بلندمدت را تغییر می‌دهد، نه محدوده اجرایی فاز اول. سایر مستندات در این تحویل تغییر نمی‌کنند؛ همگام‌سازی آن‌ها نیازمند مجوز جداگانه است.

## 2. وضعیت موجود و محدودیت بررسی

Snapshot آرشیو `pazan_khodro_template.zip` بررسی شد. پروژه شامل `index.html`، `vite.config.js`، `package.json`، `package-lock.json`، `src/styles/main.css`، `src/scripts/main.js`، پوشه‌های اولیه assets/components/modules، `public/` و `docs/adr/` است. پیکربندی Vite فعلاً فقط Tailwind plugin دارد؛ Multi-Page Input و Build-time HTML Includes هنوز پیاده نشده‌اند. نسخه‌های اعلام‌شده در package.json: Vite ^8.4.6، Tailwind CSS ^4.3.5 و @tailwindcss/vite ^4.3.5. پروژه ES Module است. اسکریپت test فعلاً placeholder ناموفق است. نسخه دقیق نصب‌شده تابع lockfile است. Snapshot جایگزین بررسی Git جاری نیست؛ هیچ Build یا تست اجرایی در این مرحله انجام نشده است.

## 3. Decision Register

| ID | تصمیم مصوب | وضعیت اجرا |
|---|---|---|
| ARCH-D01 | Static Multi-Page Architecture، بدون SPA | برنامه‌ریزی |
| ARCH-D02 | کامپوننت‌های مشترک HTML در Build Time | ابزار دقیق باز |
| ARCH-D03 | توسعه ساختار پوشه فعلی، بدون بازآرایی غیرضروری | برنامه‌ریزی |
| ARCH-D04 | Tailwind v4، @theme و Design Tokens یکپارچه | برنامه‌ریزی |
| ARCH-D05 | Vanilla JS ES Modules و Progressive Enhancement | برنامه‌ریزی |
| ARCH-D06 | محتوای اصلی HTML و قرارداد داده قابل انتقال | برنامه‌ریزی |
| ARCH-D07 | Clean URLs و خروجی Multi-Page استاتیک | تنظیم Build باز |
| ARCH-D08 | Performance Budget و کنترل Core Web Vitals | نیازمند اندازه‌گیری |
| ARCH-D09 | Git سبک و Conventional Commits | برنامه‌ریزی |
| ARCH-D10 | ثبت ADR برای تصمیمات مهم | برنامه‌ریزی |
| ARCH-D11 | استقرار خروجی dist روی هاست استاتیک | تنظیم هاست باز |
| ARCH-D12 | کنترل وابستگی‌ها و تأیید پیش از نصب | الزام |
| ARCH-D13 | WordPress-Ready Static Architecture | برنامه‌ریزی |
| ARCH-D14 | تبدیل به Custom WordPress Theme در فاز دوم | خارج از اجرای فعلی |
| ARCH-D15 | قرارداد محتوایی سازگار با CPT، Taxonomy و Custom Fields | مدل مفهومی |
| ARCH-D16 | حفظ URL، SEO، Components و Assets در مهاجرت | Gate مهاجرت |

تأیید تصمیمات فوق به معنای مجوز نصب ابزار، تغییر سورس، انتخاب افزونه WordPress یا شروع فاز دوم نیست.

## 4. معماری کلان و مرز فازها

```text
Phase 1: HTML pages + HTML partials + CSS + JS + approved content
                         |
                 Build-time assembly / Vite
                         |
                  dist/ (static HTML)
                         |
                Static hosting / QA
                         |
              Approved migration gate
                         |
Phase 2: PHP templates + template parts + WordPress content
                         |
            WordPress server-rendered HTML
                 + reused CSS / JS / media
```

فاز اول: HTML5، Tailwind v4، Vanilla JS، Vite و Git. تمام صفحات مستقل و محتوای اصلی در HTML خروجی قابل مشاهده‌اند. هیچ PHP، WordPress Core، Database، CMS، API، AJAX، پنل، پرداخت یا ارسال واقعی فرم در این فاز وجود ندارد. Search در backlog فاز بعدی است و مقایسه خودرو و نمایندگی مستقل خارج از محدوده مصوب هستند. فاز دوم به معنی تأیید خودکار این امکانات نیست.

فاز دوم: Custom WordPress Theme با رندر سمت سرور. Custom Classic Theme پیشنهاد پایه است، نه انتخاب نهایی مصوب. Block Theme، Elementor، قالب آماده و Headless WordPress برای نیاز فعلی اولویت ندارند؛ هزینه، کنترل markup و نگهداری باید پیش از انتخاب بررسی شوند.

## 5. ساختار فایل‌ها (ARCH-D03)

```text
pazan_khodro_template/
├── docs/
│   ├── adr/
│   ├── ARCHITECTURE.md
│   └── COMPONENTS.md
├── public/
├── src/
│   ├── assets/
│   │   ├── fonts/
│   │   ├── icons/
│   │   └── images/{brand,vehicles,sales,news,company}/
│   ├── components/
│   │   ├── layout/{head,header,footer}.html
│   │   ├── shared/
│   │   ├── home/
│   │   ├── vehicles/
│   │   ├── sales/
│   │   └── news/
│   ├── scripts/
│   │   ├── main.js
│   │   └── modules/
│   │       ├── navigation.js
│   │       ├── hero-slider.js
│   │       ├── vehicle-showcase.js
│   │       ├── vehicle-filter.js
│   │       ├── vehicle-gallery.js
│   │       └── purchase-inquiry.js
│   └── styles/{main,theme}.css
├── build/                     # ابزار Build در صورت نیاز و تأیید
├── index.html
├── vehicles/index.html
├── vehicles/{brand-model}/index.html
├── sales/index.html
├── sales/{slug}/index.html
├── news/index.html
├── news/{slug}/index.html
├── about/index.html
├── contact/index.html
├── services/index.html
├── faq/index.html
├── purchase-inquiry/index.html
├── privacy-policy/index.html
├── 404.html
├── vite.config.js
├── package.json
├── package-lock.json
├── README.md
├── AGENTS.md
├── .gitignore
└── dist/                      # خروجی تولیدشده؛ غیرقابل ویرایش دستی
```

این درخت طرح مقصد است، نه گزارش فایل‌های ایجادشده. عبارت‌های داخل آکولاد placeholder هستند. پوشه یا ماژول فقط هنگام نیاز ایجاد شود. `public/` برای فایل‌های نیازمند مسیر ثابت مانند robots.txt و sitemap.xml نهایی؛ تصاویر و فونت‌های تحت پردازش Build در `src/assets/`. سورس و خروجی جدا باشند. فایل‌های Markdown داخلی، اطلاعات خصوصی، node_modules و سورس غیرضروری وارد خروجی عمومی نشوند.

## 6. Page Registry و WordPress Mapping

| ID | مسیر HTML | Priority | Template پیشنهادی WordPress |
|---|---|---|---|
| PG-01 | `/` | P0 | front-page.php |
| PG-02 | `/vehicles/` | P0 | archive-vehicle.php |
| PG-03 | `/vehicles/{brand-model}/` | P0 | single-vehicle.php |
| PG-04 | `/sales/` | P0 | archive-sale.php |
| PG-05 | `/sales/{slug}/` | P0 | single-sale.php |
| PG-06 | `/about/` | P0 | page-about.php |
| PG-07 | `/contact/` | P0 | page-contact.php |
| PG-08 | `/purchase-inquiry/` | P0 | page-purchase-inquiry.php |
| PG-09 | `/404.html` (error document) | P0 | 404.php |
| PG-10 | `/news/` | P1 | home.php |
| PG-11 | `/news/{slug}/` | P1 | single-post.php |
| PG-12 | `/services/` | P1 | page-services.php |
| PG-13 | `/faq/` | P1 | page-faq.php |
| PG-14 | `/privacy-policy/` | P1 | page-privacy-policy.php |

۹ قالب P0 و ۵ قالب P1 برای تحویل کامل لازم‌اند. مسیرهای Detail برای داده‌های واقعی تکثیر می‌شوند. در WordPress نام فایل به‌تنهایی URL را تضمین نمی‌کند: CPT rewrite، has_archive، Posts Page و permalink اخبار باید مطابق جدول تنظیم و تست شوند. 404 باید برای مسیر نامعتبر HTTP 404 بدهد؛ فایل 404.html صفحه محتوایی canonical نیست. ایجاد آرشیوهای اضافی WordPress به معنای تأیید آن‌ها برای SEO نیست.

## 7. HTML Components و Build (ARCH-D01/D02/D07)

- Header، Footer، Head، Breadcrumb، Vehicle Card، Sale Card، News Card، CTA، کنترل فرم و بخش‌های مشترک یک منبع قابل استفاده مجدد داشته باشند.
- کامپوننت‌ها ورودی مفهومی مشخص، markup معنایی، حالت خالی و قواعد نمایش داشته باشند. قرارداد جزئی در COMPONENTS.md تدوین شود.
- Vite به‌صورت پیش‌فرض HTML include عمومی ندارد؛ راهکار سبک Build-time باید با نمونه کوچک، سازگاری dev/build، مسیر nested، hot reload و Tailwind بررسی و جداگانه تأیید شود. انتخاب ابزار یا ساخت اسکریپت هنوز قطعی نیست.
- از fetch کردن Header/Footer در مرورگر، تزریق محتوای اصلی با JS، iframe برای اجزای مشترک و ساخت Template Engine بزرگ خودداری شود.
- تمام ورودی‌های HTML باید در تنظیمات Multi-Page Build ثبت یا به روش قطعی کشف شوند. خروجی directory/index.html و 404.html، لینک‌ها و assets در عمق‌های مختلف تست شوند. از SPA fallback برای مسیر نامعتبر استفاده نشود.
- لینک داخلی HTML واقعی، یک H1، landmarkهای header/nav/main/footer، heading hierarchy و breadcrumb مطابق Sitemap. Head مشترک با metadata اختصاصی هر صفحه؛ بدون title یا canonical تکراری.
- مسیرهای عمومی ریشه‌محور مطابق Sitemap برای استقرار در root دامنه؛ در صورت استقرار زیرمسیر، base و URLها پیش از انتشار بازبینی شوند. مسیر assets از Build مدیریت شود و به آدرس localhost وابسته نباشد.

## 8. CSS و Design Tokens (ARCH-D04)

`main.css` ورودی CSS و `theme.css` محل توکن‌های مشترک @theme است. Tailwind v4 با Build محلی؛ CDN در Production ممنوع. کلاس‌ها به شکل کامل و قابل تشخیص در سورس نوشته شوند؛ ساخت رشته‌ای مانند `bg-${color}` ممنوع. برای فایل‌های HTML تولیدشده و بعداً PHP، پوشش source detection بررسی و در صورت نیاز @source تنظیم شود. از safelist وسیع و CSS تکراری پرهیز شود.

| Token مرجع | مقدار |
|---|---|
| navy | #122136 |
| deep | #0D1A2B |
| gold | #E2AF61 |
| goldInk | #85510E |
| ink | #152033 |
| muted | #586575 |
| line | #DCDDDF |
| surface | #F5F5F6 |
| white | #FFFFFF |
| light | #E4EAF0 |
| green | #1B7045 |

مقادیر از Homepage Spec v1.1 هستند؛ هویت بصری جدید تعریف نمی‌شود. فاصله مرجع 4، 8، 12، 16، 24، 32، 48، 64 و 80px. Breakpointهای پیش‌فرض Tailwind: sm 640، md 768، lg 1024، xl 1280، 2xl 1536px (معادل rem پیش‌فرض). Mobile First، Logical Properties، `lang="fa" dir="rtl"`، مدیریت متن لاتین با bdi/dir در صورت نیاز. فونت، مجوز، وزن‌ها، تایپ‌اسکیل و radius نهایی هنوز نیازمند تأیید هستند؛ Vazirmatn صرفاً نمونه پیشنهادی است. Contrast هر ترکیب رنگ تست شود. CSS اختصاصی محدود به نیاز واقعی؛ !important و arbitrary values بدون دلیل ممنوع.

## 9. JavaScript (ARCH-D05)

ES Modules با مسئولیت واحد، `data-*` برای hook رفتاری، state محلی، init ایمن در نبود عنصر و جلوگیری از listener تکراری. کلاس‌های ظاهری قرارداد JS نباشند. main.js فقط bootstrap مشترک؛ ماژول‌های سنگین و اختصاصی در صفحات لازم بارگذاری شوند. از global variables، inline handlers، state manager و framework غیرضروری اجتناب شود. داده ورودی اعتبارسنجی و متن غیرقابل اعتماد با textContent یا روش امن نمایش داده شود؛ از innerHTML برای ورودی کاربر اجتناب شود.

| ماژول | مسئولیت |
|---|---|
| navigation | منوی موبایل، keyboard، focus و وضعیت aria-expanded |
| hero-slider | کنترل اسلاید و توقف حرکت؛ reduced motion |
| vehicle-showcase | تعامل نمایش خودروهای Homepage |
| vehicle-filter | فیلتر محلی، URLSearchParams، reset و Back/Forward |
| vehicle-gallery | نمایش تصاویر، کنترل دسترس‌پذیر و focus |
| purchase-inquiry | اعتبارسنجی نمایشی و زمینه غیرحساس؛ بدون ارسال |

بدون JS، محتوا و لینک‌های اصلی، تصویر اولیه Hero، فهرست کامل خودروها و تماس واقعی قابل دسترسی باشند. تعاملات تکمیلی ممکن است غیرفعال شوند، اما محتوا نباید حذف شود. خطای یک ماژول نباید کل صفحه را از کار بیندازد.

## 10. Content Architecture (ARCH-D06/D15)

محتوای اصلی مستقیماً در HTML خروجی؛ داده مشترک محدود در Build Time در صورت نیاز و تأیید، نه JSON fetch در مرورگر برای رندر اصلی. داده نمونه فقط برای توسعه و غیرقابل انتشار به‌عنوان اطلاعات واقعی. داده‌ها از markup مستقل و دارای شناسه پایدار باشند. PRD مرجع کامل فیلدها است.

| Entity | قرارداد مفهومی | WordPress پیشنهادی |
|---|---|---|
| Vehicle | شناسه، brand/model/year/trim، body_type، powertrain_type، وضعیت، قیمت، معرفی، مشخصات، رسانه، روابط و منبع | CPT vehicle |
| Sale | شناسه، عنوان، تاریخ انتشار/اعتبار، وضعیت، خودروهای مرتبط، نوع فروش، قیمت، شرایط، PDF و منبع | CPT sale |
| News | عنوان، slug، خلاصه، محتوا، تاریخ، نویسنده واقعی، تصویر و ارتباط واقعی | Native Post |
| Company | نام، اطلاعات رسمی دفتر مرکزی، تماس، لوگو، خدمات | Pages / تنظیمات مشترک |
| Brand / Body / Powertrain | مقادیر پایدار و برچسب فارسی | Custom Taxonomies |
| Media | فایل، alt، ابعاد، منبع/مجوز | Media Library |

رابطه Sale و Vehicle می‌تواند چندبه‌چند باشد. تیپ و سال در صفحه مدل مگر با تأیید URL مستقل. مدل مفهومی الزام به ایجاد جدول یا فایل داده جدید در فاز اول نیست. فیلدهای اختیاری بدون داده حذف یا با برچسب صحیح نمایش داده شوند؛ صفر، موجودی یا مشخصات ساختگی ممنوع.

وضعیت Vehicle: available، coming_soon، unavailable، unknown. قیمت amount یا inquiry؛ واحد، نوع و زمان تأیید روشن؛ مبلغ نامعتبر به استعلام تبدیل شود. وضعیت Sale: upcoming، active، expired، closed، unknown. پایان اعتبار یا توقف رسمی مانع Active است؛ مرجع زمان Asia/Tehran. در Build و انتشار وضعیت بازبینی شود؛ JS منبع حقیقت نیست. طرح پایان‌یافته ارزشمند با URL قبلی و CTA غیرگمراه‌کننده حفظ شود. محتوای واقعی و تأیید مسئول فروش شرط انتشار است.

## 11. URL، Filter و Purchase Inquiry

Slug انگلیسی lowercase با خط تیره و trailing slash برای صفحات محتوایی؛ الگو `^[a-z0-9]+(?:-[a-z0-9]+)*$`. URL مستقل از قیمت و وضعیت. فیلتر `/vehicles/` با brand، body و powertrain، یک مقدار معتبر برای هر پارامتر، ترکیب AND؛ مقدار نامعتبر نادیده گرفته شود، reset و Back/Forward کار کنند. canonical به `/vehicles/`؛ صفحات مستقل برند، تیپ و ترکیب فیلترها ایجاد نشوند. بدون JS فهرست کامل در HTML باقی بماند.

`/purchase-inquiry/` می‌تواند vehicle و/یا sale غیرحساس دریافت کند؛ ارتباط معتبر بررسی و زمینه نامعتبر قابل اصلاح باشد. هیچ داده شخصی در URL، Storage، Analytics یا Network ثبت نشود. نام و موبایل صرفاً نمونه، بدون تشویق به ورود اطلاعات واقعی؛ فرم با هشدار روشن، کنترل ارسال غیرعملیاتی حتی بدون JS و مسیر تماس واقعی. هیچ پیام موفقیت ساختگی یا وعده پیگیری نمایش داده نشود. صفحه در فاز نمایشی noindex و خارج sitemap است. در WordPress فعال‌سازی واقعی فرم نیازمند تصمیم جداگانه درباره امنیت، حریم خصوصی، اعتبارسنجی سرور، ضداسپم و فرآیند رسیدگی است.

## 12. SEO Architecture

تابع SEO-D01 تا SEO-D08 و SEO_REQUIREMENTS.md: تمرکز بر خودرو و فروش، آمادگی Discover، حفظ فروش منقضی ارزشمند، عدم ایجاد صفحات مستقل فیلتر/برند/تیپ، JSON-LD، QA تمام قالب‌ها، آمادگی GSC و بررسی Analytics، robots/sitemap نهایی پس از تأیید دامنه.

- Title و Description اختصاصی، canonical مطلق معتبر در Production، OG، alt، internal links، Breadcrumb و یک H1. محتوای اصلی server/build-rendered.
- JSON-LD براساس داده واقعی: Organization، WebSite، Vehicle/Product در صورت انطباق، ItemList، BreadcrumbList، Article/NewsArticle و AutoDealer فقط در صورت انطباق واقعی. قیمت IRR با تبدیل صحیح تومان؛ بدون rating یا offer جعلی. Rich Result تضمین نمی‌شود.
- Development/Staging با noindex و کنترل دسترسی محافظت شود؛ robots.txt جایگزین noindex یا احراز هویت نیست. Production فقط پس از QA از noindex عمومی خارج شود؛ Inquiry نمایشی و صفحات غیرقابل ایندکس مستثنا.
- Sitemap فقط URL canonical قابل ایندکس و واجد شرایط؛ robots و sitemap نهایی پس از دامنه. 404 واقعی، 301 برای تغییر دائمی با مقصد مرتبط، بدون redirect chain یا soft 404.
- Discover: تصویر معتبر ترجیحاً حداقل 1200px، max-image-preview:large برای محتوای واجد شرایط، عنوان دقیق و محتوای اصیل. Analytics/GSC بعد از تأیید و بدون داده شخصی؛ نصب ابزار فعلاً مجاز نیست.
- در مهاجرت WordPress، یک مالک برای metadata و schema تعیین شود؛ خروجی تکراری theme و SEO plugin ممنوع. آرشیوهای خودکار، attachment URLs و queryها بازبینی شوند.

## 13. Performance (ARCH-D08)

| معیار | هدف |
|---|---|
| LCP | ≤ 2.5s |
| INP | ≤ 200ms |
| CLS | ≤ 0.1 |
| Lighthouse Performance | 90+ |
| Lighthouse Accessibility / Best Practices | هرکدام 95+ |
| Lighthouse SEO | 100 |
| CSS اولیه gzip | ≤ 35 KB |
| JS اولیه gzip | ≤ 50 KB |
| WOFF2 اولیه مجموع | ≤ 150 KB |
| Hero اولیه | ≤ 300 KB |
| مجموع انتقال اولیه | ≤ 800 KB |

بودجه‌ها هدف مهندسی اولیه‌اند، نه نتیجه اندازه‌گیری. انتقال اولیه شامل منابع لازم برای نمایش اولیه با cache سرد است؛ شرایط شبکه، viewport، دستگاه و روش اندازه‌گیری ثبت شوند. CSS/JS برحسب gzip و منابع باینری برحسب حجم انتقال؛ از دو بار شمردن منابع پرهیز شود. تجاوز مستند نیازمند بهینه‌سازی یا تأیید تغییر بودجه است. CWV میدانی در صدک 75 پس از داده کافی ارزیابی شود؛ Lighthouse آزمایشگاهی جایگزین INP واقعی نیست.

تصاویر AVIF/WebP متناسب، srcset/sizes، width/height یا aspect ratio، lazy خارج viewport، عدم lazy برای LCP، preload/fetchpriority فقط با شواهد. تصاویر خودرو بدون اعوجاج؛ فونت WOFF2 با وزن محدود و font-display مناسب. SVG سبک و امن؛ انیمیشن محدود، احترام به prefers-reduced-motion. Cache طولانی برای assets هش‌دار، سیاست بازاعتبارسنجی HTML، compression مناسب هاست. تست روی موبایل و صفحات نماینده، نه فقط Homepage.

## 14. Accessibility و QA پایه

هدف WCAG 2.2 AA: keyboard navigation، focus visible، skip link، label و خطای قابل فهم، contrast، ترتیب منطقی DOM، touch target مناسب، کنترل اسلایدر و dialog، aria-current و aria-expanded در جای لازم. ARIA جایگزین semantic HTML نیست. بررسی RTL، اعداد و واحدهای لاتین، zoom و reflow. تست Chrome، Firefox، Edge و Safari و دستگاه موبایل. ابزار خودکار مکمل تست دستی است، نه اثبات انطباق کامل.

## 15. Git و ADR (ARCH-D09/D10)

main پایدار؛ شاخه‌های کوتاه `feature/homepage`، `feature/vehicles`، `feature/sales`، `fix/*` و `docs/*`. Conventional Commits مانند `feat(vehicles): add static listing` و `docs(architecture): record decisions`. تغییر کوچک و قابل بازگشت، review و Build قبل از merge؛ lockfile در Git، node_modules و dist تولیدی خارج از سورس. Git Flow سنگین لازم نیست.

| ADR پیشنهادی | موضوع |
|---|---|
| ADR-001 | Static MPA |
| ADR-002 | Build-time HTML Components |
| ADR-003 | Tailwind CSS Architecture |
| ADR-004 | Vanilla JS Modules |
| ADR-005 | URL & Static Build Strategy |
| ADR-006 | Content & SEO Architecture |
| ADR-007 | Deployment Strategy |
| ADR-008 (پیشنهادی) | WordPress Migration Boundary |

هر ADR: Context، Decision، Alternatives، Consequences، Status، تاریخ و ارجاع ARCH-D. شماره ADR-008 پیشنهاد مستندسازی است؛ فایل ADR جداگانه در این تحویل ایجاد نشده است. تغییر تصمیم مصوب با ADR جایگزین و تأیید کارفرما؛ تاریخچه حذف نشود.

## 16. Dependency Policy (ARCH-D12)

Vite، Tailwind و plugin موجود حفظ شوند. Lucide مشروط به نیاز و تأیید؛ Swiper فقط اگر تعامل موردنیاز با Vanilla JS به‌صرفه نباشد؛ GSAP فعلاً رد شده؛ ESLint/Prettier پیشنهاد قابل بررسی. React، Vue، Next.js، Bootstrap، jQuery و Tailwind CDN خارج از معماری مصوب. هر وابستگی جدید باید مسئله، جایگزین بدون پکیج، حجم، امنیت، مجوز، نگهداری و اثر مهاجرت را مستند کند و پیش از نصب تأیید شود. نسخه Node/npm و سازگاری محیط Build در README ثبت و با lockfile بازتولید شود.

## 17. Build، Deployment و Release (ARCH-D11)

دستورهای موجود: `npm run dev`، `npm run build`، `npm run preview`. نصب بازتولیدپذیر با `npm ci` در محیط مجاز و پس از تأیید؛ این سند هیچ دستوری اجرا نکرده است. Preview صرفاً تست خروجی، نه سرور Production. test فعلی placeholder است و نباید Gate موفق تلقی شود.

مسیر انتشار: بررسی سورس → Build → بررسی همه HTMLهای dist و assets → QA روی staging محافظت‌شده → تأیید محتوا/دامنه/هاست → انتشار dist → smoke test و امکان rollback به نسخه قبلی. هاست استاتیک باید HTTPS، directory index، canonical redirects، MIME، compression، cache و HTTP 404 صحیح داشته باشد. تنظیمات Apache/Nginx/LiteSpeed پس از مشخص‌شدن هاست؛ هیچ فایل تنظیمات فرضی در این مرحله ایجاد نمی‌شود. نسخه خروجی و commit انتشار ثبت شود.

## 18. WordPress Migration Architecture (ARCH-D13–D16)

### 18.1. قابلیت استفاده مجدد

HTML markup، CSS tokens، responsive classes، JS modules، media و قراردادهای URL/SEO باید تا حد امکان منتقل شوند. Build-time includes با PHP template parts و داده‌های ثابت با WordPress Loop و queryهای سمت سرور جایگزین می‌شوند. انتقال بدون بازنویسی کامل هدف است، نه تضمین درصد مشخص. از selector وابسته به تعداد ثابت خودروها یا IDهای موقت جلوگیری شود.

| HTML Component | PHP مقصد پیشنهادی |
|---|---|
| header.html / footer.html | header.php / footer.php |
| head.html | head markup و wp_head در header.php |
| vehicle-card.html | template-parts/vehicle-card.php |
| sale-card.html | template-parts/sale-card.php |
| news-card.html | template-parts/news-card.php |
| breadcrumb.html | template-parts/breadcrumb.php |
| hero.html | template-parts/hero.php |
| vehicle-showcase.html | template-parts/vehicle-showcase.php |
| purchase-cta.html | template-parts/purchase-cta.php |

### 18.2. ساختار مفهومی Theme آینده (پیشنهادی)

```text
wp-content/themes/pazan-khodro/
├── style.css                  # Theme metadata
├── functions.php              # setup / enqueue
├── index.php                  # fallback
├── header.php
├── footer.php
├── front-page.php
├── archive-vehicle.php
├── single-vehicle.php
├── archive-sale.php
├── single-sale.php
├── home.php
├── single-post.php
├── page.php
├── page-{slug}.php
├── 404.php
├── template-parts/
└── assets/                   # compiled CSS / JS / media as appropriate
```

ساختار نهایی وابسته به انتخاب نوع Theme و pipeline است. PHP templateها در صورت انتخاب Classic Theme از `get_header()`، `get_footer()`، `get_template_part()`، `wp_head()`، `wp_footer()`، `wp_body_open()` و `language_attributes()` در جای مناسب استفاده کنند. Assets با enqueue و نسخه‌گذاری/manifest مدیریت شوند؛ مسیر فایل و دامنه hardcode نشود. کلاس‌های Tailwind در PHP نیز اسکن شوند. خروجی نهایی با RTL و pluginهای تأییدشده regression test شود.

### 18.3. مرز Theme و Content Plugin

پیشنهاد: CPTها، Taxonomyها و منطق محتوایی پایدار در plugin اختصاصی پروژه، مستقل از Theme؛ Theme مسئول نمایش. ACF در برابر Custom Fields اختصاصی، مدل ذخیره روابط، capabilityها، نسخه PHP/WordPress، هاست و SEO plugin هنوز باز هستند. داده‌ها با API استاندارد WordPress و اعتبارسنجی، sanitization و escaping متناسب با context مدیریت شوند. Nonce به‌تنهایی جایگزین authorization نیست. هیچ plugin یا PHP در فاز اول ایجاد نشود.

### 18.4. برنامه مهاجرت و Gateها

| مرحله | خروجی / معیار عبور |
|---|---|
| M0 — Freeze | قالب HTML کامل، Build و QA، snapshot URL و metadata و commit مرجع |
| M1 — Design technical | تأیید WORDPRESS_ARCHITECTURE.md، نوع Theme، هاست، PHP، CMS model، plugin policy |
| M2 — Staging | محیط WordPress محافظت‌شده، backup و تنظیم permalink مطابق Sitemap |
| M3 — Theme conversion | انتقال templateها و parts، enqueue assets، Tailwind PHP scan، حفظ رفتار RTL |
| M4 — Content migration | ورود محتوای واقعی، media، روابط، status/price و slugهای پایدار؛ تطبیق داده با منبع |
| M5 — SEO parity | crawl مقایسه‌ای URLها، metadata، canonical، schema، robots، sitemap، 404 و redirect mapping |
| M6 — Regression | QA همه ۱۴ نوع قالب، accessibility، performance، security و فرم‌ها طبق scope مصوب |
| M7 — Release | تأیید کارفرما، backup فایل و DB، برنامه rollback، cutover و smoke test |
| M8 — Monitoring | GSC، خطاهای crawl/404، CWV و بررسی conversion فقط با ابزار و فرآیند مصوب |

اگر قالب HTML قبل از مهاجرت عمومی شده باشد، URLهای منتشرشده و سیگنال‌های SEO باید حفظ شوند؛ در غیر این صورت همان قرارداد URL برای انتشار نخست استفاده شود. تغییر URL فقط با mapping و 301 مرتبط. Rollback فاز WordPress باید سازگاری نسخه Theme و Database را در نظر بگیرد؛ بازگردانی DB بدون بررسی داده جدید ممنوع. زمان‌بندی و مسئول اجرا در WORDPRESS_MIGRATION_PLAN.md تعیین می‌شوند.

## 19. Risk Register

| ریسک | اثر | کنترل |
|---|---|---|
| Vite بدون HTML includes و MPA فعلی | تکرار کد یا حذف صفحات از Build | نمونه محدود و تأیید ابزار، تست nested output |
| وابستگی شدید markup به داده نمونه | بازنویسی هنگام مهاجرت | قرارداد ورودی، حالت خالی و تعداد متغیر |
| کلاس‌های داینامیک Tailwind | CSS ناقص در Build/PHP | کلاس کامل و تست source detection |
| تغییر permalink یا آرشیو خودکار WP | افت SEO و duplicate content | URL parity و کنترل indexability |
| قیمت/فروش قدیمی در سایت استاتیک | گمراهی کاربر | مسئول محتوا و بازبینی پیش از انتشار/انقضا |
| فرم نمایشی در مسیر واقعی | افت اعتماد یا نشت داده | هشدار، عدم ارسال/ذخیره، تماس معتبر |
| تصویر و فونت سنگین | LCP ضعیف | بودجه و تست cache سرد |
| افزونه‌های غیرضروری | امنیت و نگهداری | approval gate و بررسی سازگاری |
| نامشخص بودن دامنه و هاست | canonical و deployment ناقص | Gate انتشار؛ عدم استفاده از دامنه فرضی |
| اختلاف Snapshot با Git جاری | تصمیم اجرایی نامعتبر | بررسی سورس جاری پیش از هر تغییر |

## 20. Acceptance Criteria و Definition of Done

- [ ] هر ۱۴ نوع قالب P0/P1 مطابق PRD و Sitemap در خروجی قابل دسترسی است؛ مسیر نامعتبر HTTP 404 دارد.
- [ ] Build موفق، تمام ورودی‌های MPA حاضر، بدون asset یا لینک شکسته، بدون خطای Console؛ HTML validation انجام شده است.
- [ ] اجزای مشترک از منبع واحد Build می‌شوند؛ HTML اصلی بدون JS قابل خواندن است؛ هیچ runtime include برای محتوای اصلی وجود ندارد.
- [ ] فیلتر، reset، URL و Back/Forward مطابق قرارداد؛ Inquiry بدون ارسال، ذخیره یا پیام موفقیت ساختگی.
- [ ] RTL، responsive، keyboard، focus، contrast و reduced motion تست دستی و خودکار شده‌اند.
- [ ] metadata، schema، canonical، indexability، robots و sitemap مطابق محیط؛ هیچ داده ساختگی یا placeholder عمومی نیست.
- [ ] بودجه عملکرد و Lighthouse روی صفحات نماینده اندازه‌گیری و نتایج ثبت شده؛ انحراف نیازمند تأیید است.
- [ ] خروجی مستقل از WordPress، Backend و CDN است؛ پکیج تأییدنشده وجود ندارد.
- [ ] قرارداد داده، کامپوننت و URL قابل انتقال است؛ تصمیمات مهم ADR دارند و تغییرات Git قابل بازگشت‌اند.
- [ ] Gate انتشار عمومی شامل دامنه، هاست، محتوای تأییدشده، کنترل دسترسی staging و smoke test است.

این چک‌لیست معیار پذیرش آینده است؛ هیچ موردی به‌عنوان تست موفق فعلی علامت نخورده است.

## 21. تصمیمات باز و ترتیب اجرا

| موضوع باز | زمان تصمیم |
|---|---|
| ابزار HTML includes و روش MPA inputs | پیش از تغییر Build |
| فونت، مجوز، تایپ‌اسکیل و radius نهایی | FRONTEND_STANDARDS / COMPONENTS |
| ابزار icon/slider/lint/format | هنگام نیاز و قبل از نصب |
| دامنه، هاست، base و تنظیم HTTP | پیش از انتشار |
| محتوای واقعی خودرو/فروش/شرکت و مالک تأیید | پیش از تکمیل صفحات |
| نوع نهایی Theme، PHP/WP، CPT plugin، ACF یا Custom Fields | پیش از فاز دوم |
| SEO plugin، فرم واقعی، Analytics، امنیت و عملیات WordPress | پیش از فعال‌سازی در فاز دوم |

ترتیب پیشنهادی بعدی: `FRONTEND_STANDARDS.md` → `COMPONENTS.md` → مشخصات صفحات داخلی → `ACCEPTANCE_CRITERIA.md` → بررسی سورس جاری و طرح تغییر محدود → تأیید → پیاده‌سازی. `WORDPRESS_ARCHITECTURE.md` و `WORDPRESS_MIGRATION_PLAN.md` پیش از اجرای فاز دوم تدوین شوند. همگام‌سازی PROJECT_CONTEXT، PROJECT_SCOPE و PRD با هدف جدید WordPress به‌صورت Change Request مستقل.

## 22. منابع فنی مرجع برای اجرا

- Vite Multi-Page App: https://vite.dev/guide/build.html#multi-page-app
- Tailwind theme: https://tailwindcss.com/docs/theme
- Tailwind source detection: https://tailwindcss.com/docs/detecting-classes-in-source-files
- WordPress Theme Handbook: https://developer.wordpress.org/themes/
- WordPress Template Hierarchy: https://developer.wordpress.org/themes/templates/template-hierarchy/
- WordPress Post Types: https://developer.wordpress.org/plugins/post-types/
- Google Search Central: https://developers.google.com/search/docs
- Core Web Vitals: https://web.dev/articles/vitals
- WCAG 2.2: https://www.w3.org/TR/WCAG22/

پیوندها منابع مرجع مرحله اجرا هستند؛ بررسی زنده نسخه‌ها و مستندات در این تحویل انجام نشده است.

## 23. تاریخچه و کنترل تغییرات

| نسخه | تاریخ | شرح |
|---|---|---|
| 1.0 | 2026-12-29 | ثبت ARCH-D01 تا ARCH-D16 مصوب؛ Static MPA آماده مهاجرت به Custom WordPress Theme |

تنها همین سند تولید شده است. سورس، آرشیو، پکیج‌ها و سایر مستندات بدون تغییر باقی مانده‌اند. این سند مجوز اجرای تغییرات یا تأیید تصمیمات باز نیست.
