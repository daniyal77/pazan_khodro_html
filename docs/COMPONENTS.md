# COMPONENTS — قرارداد کامپوننت‌های وب‌سایت پاژن خودرو

| مشخصه | مقدار |
|---|---|
| Version | 1.0 |
| Date | 2026-12-29 |
| Status | Approved — CMP-D01 تا CMP-D16 |
| Phase | WordPress-Ready Static HTML |
| Target path | docs/COMPONENTS.md |

## 1. هدف و مبنا

این سند مرجع مسئولیت، قرارداد محتوا، رفتار، وابستگی، استفاده مجدد و پذیرش کامپوننت‌های ۱۴ قالب مصوب است. تأیید سند مجوز تغییر سورس نیست. مرجع بصری Homepage طرح ۵ در HOMEPAGE_SPEC-v1.1.md است؛ طراحی داخلی در این سند انجام نمی‌شود.

مراجع داخلی: PROJECT_SCOPE.md، PROJECT_CONTEXT.md، COMPETITOR_ANALYSIS.md، PRD-v1.0.md (§5–7 و §11)، SITEMAP.md (§3–9)، USER_JOURNEY.md (§5–9)، HOMEPAGE_SPEC-v1.1.md (§3–12)، SEO_REQUIREMENTS.md، ARCHITECTURE.md (§5–14 و §18)، FRONTEND_STANDARDS.md (§4–20؛ فایل ارائه‌شده FRONTEND_STANDARDS (1).md). در تعارض، تصمیم مصوب جدیدتر در حوزه مربوطه ملاک است؛ تعارض حل‌نشده باید گزارش شود، نه اینکه پنهانی Scope تغییر کند.

## 2. Decision Register

| ID | تصمیم مصوب | وضعیت |
|---|---|---|
| CMP-D01 | اشتراک HTML در Build-time؛ نه runtime fetch یا iframe | Approved |
| CMP-D02 | تفکیک Foundations، Shared، Domain، Sections و Pages؛ Layout زیرمجموعه Shared ساختاری | Approved |
| CMP-D03 | استفاده مجدد بدون abstraction غیرضروری | Approved |
| CMP-D04 | ساختار پوشه‌های موضوعی کامپوننت‌ها | Approved |
| CMP-D05 | قرارداد مستقل برای هر کامپوننت | Approved |
| CMP-D06 | data-* برای hook رفتاری مستقل از کلاس ظاهری | Approved |
| CMP-D07 | Hero Slider با Vanilla JS و بدون autoplay | Approved |
| CMP-D08 | Vehicle Showcase با Tabs و Vanilla JS | Approved |
| CMP-D09 | Vehicle Gallery با Vanilla JS | Approved |
| CMP-D10 | FAQ با details/summary بومی | Approved |
| CMP-D11 | عدم استفاده از Swiper در این مرحله | Approved |
| CMP-D12 | تعریف variant/state بر اساس نیاز واقعی | Approved |
| CMP-D13 | Progressive Enhancement و fallback بدون JS | Approved |
| CMP-D14 | آمادگی تبدیل به WordPress template parts | Approved |
| CMP-D15 | ترتیب توسعه مبتنی بر وابستگی | Approved |
| CMP-D16 | Acceptance Criteria مستقل برای کامپوننت‌ها | Approved |

## 3. معماری و قواعد استفاده

- Foundations: theme.css، main.css، توکن‌ها، typography، RTL و focus؛ بدون HTML component اجباری برای هر utility.
- Shared: Layout، Navigation، کنترل‌های مشترک و فرم‌ها. Domain: خودرو، فروش و اخبار. Sections: ترکیب کامپوننت‌ها در Homepage و صفحات داخلی. Pages: مالک ترتیب بخش‌ها، H1 و metadata.
- وابستگی یک‌طرفه Pages → Sections → Domain/Shared → Foundations؛ وابستگی دوری و import صفحه از کامپوننت ممنوع. Header/Footer/Head/Cards یک منبع مشترک دارند.
- HTML نهایی کامل، قابل crawl و مستقل از JS است. روش include و MPA هنوز باز است؛ Vite به تنهایی include عمومی ندارد. ابزار جدید فقط پس از نمونه و تأیید مستقل.
- نام فایل kebab-case، ID یکتا، کلاس Tailwind کامل و قابل تشخیص در Build. از global state، inline handlers، کلاس‌های ساخته‌شده با رشته، Web Components و framework جدید خودداری شود.
- مسیرهای زیر طرح مقصد هستند؛ فایل مستقل فقط برای reuse واقعی. قراردادها مفهومی‌اند و به معنی انتخاب syntax موتور template نیستند.

```text
src/components/
  layout/{head,header,footer,breadcrumb}.html
  shared/{button,section-heading,status-badge,empty-state,purchase-cta}.html
  home/{hero-slider,brand-showcase,vehicle-showcase,sales-offers,about-section,why-us,services-section,latest-news,mobile-sticky-cta}.html
  vehicles/{vehicle-card,vehicle-filter,vehicle-gallery,vehicle-specifications}.html
  sales/{sale-card,sale-conditions,sale-status}.html
  news/{news-card,article-header,article-content}.html
  forms/{form-field,purchase-inquiry}.html
src/scripts/modules/{navigation,hero-slider,vehicle-showcase,vehicle-filter,vehicle-gallery,purchase-inquiry}.js
src/styles/{main,theme}.css
```

## 4. قرارداد عمومی (برای تمام ردیف‌های Registry)

هر ردیف زیر دارای ID پایدار، اولویت، مسئولیت، ورودی/حالت، وابستگی یا محل استفاده و معیار پذیرش اختصاصی است. مسیر فایل از §3 و نام کامپوننت تعیین می‌شود؛ اجزای کوچک inline در والد معنایی باقی می‌مانند. قواعد زیر بخشی از AC تک‌تک ردیف‌ها هستند:

- ورودی ضروری ناقص: داده جعلی تولید نشود؛ نمایش امن، حذف جزء اختیاری یا توقف انتشار محتوای ضروری. Empty، unknown و zero معادل نیستند. عنوان طولانی، یک/چند نمونه و داده ناقص تست شود.
- HTML معنایی؛ link برای مقصد و button برای action؛ heading متناسب با صفحه؛ یک H1 در صفحه. ID و aria-controls یکتا، focus visible، نام دسترس‌پذیر و ترتیب DOM منطقی. ARIA فقط در صورت نیاز.
- Mobile First، RTL، Logical Properties، bdi برای متن لاتین، بدون overflow ناخواسته؛ reflow در 320px، zoom 200%، target حداقل 24px با استثناهای WCAG و ترجیح 44px؛ contrast متن معمولی 4.5:1 و متن بزرگ/کنترل 3:1 حسب معیار.
- JS enhancement اختیاری: محتوای اصلی و لینک‌ها بدون JS در HTML باقی بمانند؛ کنترل‌های غیرعملی پنهان یا غیرفعال؛ خطای یک ماژول مستقل از بقیه. reduced motion رعایت شود.
- SEO: لینک واقعی، متن و داده قابل مشاهده، alt متناسب، width/height و srcset/sizes در صورت نیاز؛ lazy فقط خارج viewport اولیه، LCP eager. Schema در سطح صفحه با داده واقعی؛ هر Card تولیدکننده خودکار Schema مستقل نیست.
- WP mapping: Layout به header.php/footer.php یا template-parts/layout؛ Shared و Domain به template-parts/{group}/{name}.php در صورت reuse؛ Sections به template-parts/home؛ utilities در CSS باقی می‌مانند. هیچ PHP در فاز اول ایجاد نشود.

## 5. Component Registry

### 5.1 Layout

| ID | Component | Priority | Inputs / States | Dependency / Usage | Acceptance Criteria اختصاصی |
|---|---|---|---|---|---|
| LAY-01 | Document Head | P0 | title، description، canonical، OG، robots، JSON-LD صفحه | تمام صفحات | یک title؛ canonical فقط طبق سیاست محیط؛ بدون metadata تکراری |
| LAY-02 | Header | P0 | لوگو، مسیر جاری، nav، CTA | Desktop/Mobile Navigation | لینک‌های معتبر؛ sticky دسکتاپ مطابق Spec؛ بدون پوشاندن محتوا |
| LAY-03 | Desktop Navigation | P0 | آیتم‌های مصوب، active | Header | aria-current فقط مقصد جاری؛ keyboard کامل |
| LAY-04 | Mobile Navigation | P0 | آیتم‌ها، open/closed | Header + navigation.js | Escape، بازگشت focus، aria-expanded؛ در modal محصورسازی focus و جلوگیری از تعامل پس‌زمینه؛ fallback لینک‌های قابل دسترسی |
| LAY-05 | Footer | P0 | اطلاعات رسمی شرکت، تماس، لینک‌ها | تمام صفحات | بدون اطلاعات یا لینک ساختگی |
| LAY-06 | Breadcrumb | P0 | آرایه label/url، صفحه جاری | صفحات داخلی جز 404 | nav با نام مشخص؛ آخرین آیتم aria-current؛ مطابق Sitemap |
| LAY-07 | Container | P0 | محتوا و عرض متناسب | Foundations | بدون overflow؛ utility نه فایل اجباری |
| LAY-08 | Skip Navigation | P0 | شناسه main | تمام صفحات | اولین مسیر focus قابل استفاده؛ انتقال به main |

### 5.2 Shared

| ID | Component | Priority | Inputs / States | Dependency / Usage | Acceptance Criteria اختصاصی |
|---|---|---|---|---|---|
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

### 5.3 Vehicle

| ID | Component | Priority | Inputs / States | Dependency / Usage | Acceptance Criteria اختصاصی |
|---|---|---|---|---|---|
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

### 5.4 Sales

| ID | Component | Priority | Inputs / States | Dependency / Usage | Acceptance Criteria اختصاصی |
|---|---|---|---|---|---|
| SAL-01 | Sale Card | P0 | title، slug، vehicles، dates، status | SHR-04/05 | مقصد Detail؛ وضعیت و تاریخ واقعی |
| SAL-02 | Sale Listing | P0 | طرح‌ها و وضعیت | SAL-01 | فهرست HTML؛ طرح معتبر و منقضی قابل تمایز |
| SAL-03 | Sale Status | P0 | upcoming/active/expired/closed/unknown | Card/Detail | تطابق با تاریخ و توقف رسمی؛ unknown فعال نیست |
| SAL-04 | Sale Dates | P0 | start/end، timezone | Card/Detail | time با datetime معتبر؛ نمایش فارسی؛ Asia/Tehran |
| SAL-05 | Sale Conditions | P0 | شرایط رسمی، مدارک/محدودیت، منبع | Detail | بدون ادعای غیررسمی؛ متن در HTML؛ PDF مکمل |
| SAL-06 | Payment Conditions Table | P0 | ردیف‌ها، مبالغ، موعد و واحد | SAL-05 | caption/header معنایی؛ scroll کنترل‌شده؛ بدون پرداخت آنلاین |
| SAL-07 | Related Vehicles | P0 | مدل‌های مرتبط | VEH-01 | پشتیبانی چند مدل؛ لینک واقعی؛ بدون رابطه فرضی |

### 5.5 News

| ID | Component | Priority | Inputs / States | Dependency / Usage | Acceptance Criteria اختصاصی |
|---|---|---|---|---|---|
| NWS-01 | News Card | P1 | title، slug، image، date، excerpt | SHR-05 | لینک Detail؛ تاریخ و تصویر معتبر |
| NWS-02 | News Grid | P1 | فهرست مقالات | NWS-01 | HTML کامل؛ empty state؛ بدون infinite scroll اجباری |
| NWS-03 | Article Header | P1 | title، lead، image، metadata | NWS-05 | H1 یکتا در Detail؛ تصویر شاخص معتبر |
| NWS-04 | Article Content | P1 | body، headings، media، links | Detail | HTML معنایی؛ H2/H3؛ محتوای غیرقابل اعتماد sanitize در فاز CMS |
| NWS-05 | Article Metadata | P1 | published/modified، author در صورت تأیید | Card/Detail | ISO datetime؛ تاریخ اصلاح واقعی؛ نویسنده جعلی ممنوع |
| NWS-06 | Related Articles | P1 | مقالات مرتبط | NWS-01 | لینک مرتبط واقعی؛ عدم تکرار مقاله جاری |

### 5.6 Homepage Sections

| ID | Component | Priority | Inputs / States | Dependency / Usage | Acceptance Criteria اختصاصی |
|---|---|---|---|---|---|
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

## 6. Page Composition Matrix

Layout مشترک: Head، Header، Footer، Skip Navigation و Container؛ Breadcrumb در صفحات داخلی به‌جز 404. اجزای زیر افزون بر Layout هستند. اولویت قالب مستقل از اولویت اجزای مشترک است.

| Page | Priority | Components / محتوای اختصاصی |
|---|---|---|
| PG-01 `/` | P0 | HP-01…11 به ترتیب مصوب |
| PG-02 `/vehicles/` | P0 | VEH-01/02/03، SHR-06 |
| PG-03 `/vehicles/{brand-model}/` | P0 | VEH-05…11، SAL-01 در Related Sales |
| PG-04 `/sales/` | P0 | SAL-01/02/03/04، SHR-06 |
| PG-05 `/sales/{slug}/` | P0 | SAL-03…07، SHR-15 با وضعیت معتبر |
| PG-06 `/about/` | P0 | SHR-03/05/14؛ معرفی و اطلاعات رسمی شرکت |
| PG-07 `/contact/` | P0 | SHR-14؛ راه‌های تماس واقعی و نقشه فقط در صورت تأیید |
| PG-08 `/purchase-inquiry/` | P0 | SHR-07/08/09/10/14؛ purchase-inquiry.html |
| PG-09 `/404.html` | P0 | SHR-06/01؛ مسیر بازیابی؛ HTTP 404 واقعی در میزبان |
| PG-10 `/news/` | P1 | NWS-01/02، SHR-06 |
| PG-11 `/news/{slug}/` | P1 | NWS-03…06 |
| PG-12 `/services/` | P1 | SHR-03/14؛ محتوای خدمات رسمی |
| PG-13 `/faq/` | P1 | SHR-11؛ پرسش و پاسخ واقعی |
| PG-14 `/privacy-policy/` | P1 | محتوای معنایی مطابق رفتار واقعی سایت |

بخش‌های اختصاصی About/Contact/Services/Privacy/404 تا زمان وجود reuse واقعی در سطح Page باقی می‌مانند. قرارداد محتوایی تفصیلی در Page Specifications بعدی؛ هیچ قالب جدیدی اضافه نشده است.

## 7. Business Rules و قرارداد داده

### 7.1 خودرو و فروش

- مدل و slug پایدار، برند، نوع بدنه، قوای محرکه، تصاویر و مشخصات رسمی؛ تیپ‌ها در Detail مدل مگر تصمیم مستقل. قیمت مبلغ معتبر با نوع/تاریخ و واحد تومان یا استعلام؛ تبدیل IRR دقیق. صفر جایگزین null نیست.
- وضعیت خودرو: available، coming_soon، unavailable، unknown. وضعیت فروش: upcoming، active، expired، closed، unknown. منبع حقیقت داده رسمی فروش است نه ساعت مرورگر. تاریخ بدون ساعت در نبود قاعده رسمی متفاوت تا پایان روز Asia/Tehran معتبر است. توقف رسمی مقدم است.
- طرح می‌تواند چند خودرو داشته باشد. طرح منقضی با ارزش محتوایی حفظ شود؛ CTA فعال حذف و مسیر جایگزین واقعی ارائه شود. تاریخ‌ها machine-readable و نمایش فارسی باشند.
- فیلتر فقط brand/body/powertrain، یک مقدار معتبر در هر محور و AND میان محورها؛ شمارش نتیجه، reset، URLSearchParams و popstate. پارامتر نامعتبر نادیده گرفته شود؛ بدون JS کل فهرست. canonical فهرست پایه، query خارج sitemap؛ بدون صفحات SEO مستقل ترکیب فیلتر.

### 7.2 Purchase Inquiry — قرارداد ایمنی P0

| فیلد مفهومی | Required | رفتار |
|---|---|---|
| vehicle | بله | انتخاب مدل معتبر |
| sale | خیر | فقط طرح معتبر مرتبط |
| full_name | بله | نمونه غیرواقعی؛ trim |
| mobile | بله | نمونه غیرواقعی؛ اعتبارسنجی ساختاری موبایل ایران و تبدیل ارقام فارسی/عربی |
| note | خیر | حداکثر ۳۰۰ نویسه؛ فقط نمونه |

- هشدار نمایشی قبل از تعامل؛ تشویق به ورود اطلاعات واقعی ممنوع. تماس واقعی برجسته. هیچ فرم submit-capable، name برای کنترل‌های نمایشی یا button type=submit وجود نداشته باشد؛ دکمه نمایشی type=button. حتی بدون JS و با Enter ارسال انجام نشود.
- بدون Network request، Email، Analytics، Storage یا داده شخصی در URL. بدون پیام ثبت موفق یا وعده تماس. اعتبارسنجی محلی مالکیت شماره را اثبات نمی‌کند.
- فقط query غیرحساس vehicle/sale با slug معتبر؛ رابطه طرح و مدل بررسی شود؛ طرح نامعتبر/منقضی فعال تلقی نشود. صفحه و تمام variantها noindex طبق SEO؛ خارج sitemap.

## 8. JavaScript Interaction Contracts

نام hookهای زیر قرارداد پیشنهادی اجرایی برای پیاده‌سازی آتی است؛ نه فایل ایجادشده. هر init باید نبود root را تحمل کند، چند instance را مستقل مدیریت کند و listener تکراری نسازد. کلاس ظاهری hook نیست.

| Module | Root hook پیشنهادی | State / Events | Fallback و آزمون |
|---|---|---|---|
| navigation.js | data-mobile-nav | open/closed، click، Escape، focus return، تغییر viewport | لینک‌ها بدون JS؛ modal پس‌زمینه inert در صورت استفاده؛ reset هنگام desktop |
| hero-slider.js | data-hero-slider | activeIndex، prev/next؛ بدون timer | اول visible؛ اسلاید مخفی focusable نیست؛ ۰/۱/۳ آیتم و reduced motion |
| vehicle-showcase.js | data-vehicle-showcase | activeTab، click/keyboard، prev/next | همه مدل‌ها خطی؛ panel/CTA همگام؛ ID یکتا |
| vehicle-filter.js | data-vehicle-filter | query، change/reset/popstate، count | همه کارت‌ها؛ invalid query، no result، history، reset |
| vehicle-gallery.js | data-vehicle-gallery | activeIndex، انتخاب تصویر، prev/next | تصاویر/لینک‌ها قابل دسترسی؛ یک تصویر بدون کنترل؛ بدون lightbox اجباری |
| purchase-inquiry.js | data-purchase-inquiry | context validation، demo validation | بدون submit حتی با JS خاموش؛ هیچ انتقال داده؛ تماس واقعی |

FAQ از details/summary؛ Sticky CTA و transition سبک با CSS. Tabs طبق الگوی ARIA و keyboard با جهت RTL سازگار؛ اسلاید یا panel مخفی از ترتیب focus خارج شود. پیام شمارش فیلتر در live region مناسب و بدون اعلان آزاردهنده. main.js فقط bootstrap؛ ماژول اختصاصی فقط صفحه لازم. Swiper و GSAP در این مرحله استفاده نمی‌شوند.

## 9. Design Tokens، Responsive و Performance

از theme.css و @theme مصوب استفاده شود؛ navy #122136، deep #0D1A2B، gold #E2AF61، goldInk #85510E، ink #152033، muted #586575، line #DCDDDF، surface #F5F5F6، white #FFFFFF، light #E4EAF0، green #1B7045. فاصله‌ها 4/8/12/16/24/32/48/64/80px؛ breakpoints پیش‌فرض Tailwind 640/768/1024/1280/1536px. فونت محلی Vazirmatn مطابق استاندارد فرانت؛ فایل و مجوز و جزئیات تایپ‌اسکیل/radius/shadow نیازمند تکمیل. هیچ هویت بصری جدید تعریف نمی‌شود.

بودجه اولیه در سطح صفحه (gzip برای CSS/JS): CSS ≤35KB، JS ≤50KB، WOFF2 ≤150KB، Hero ≤300KB، cold transfer ≤800KB. بودجه مستقل هر کامپوننت بدون اندازه‌گیری تعیین نمی‌شود. هدف LCP≤2.5s، INP≤200ms، CLS≤0.1؛ Lighthouse Performance 90+، Accessibility 95+، Best Practices 95+، SEO 100. این اعداد هدف‌اند نه نتیجه آزمون. تصویر شاخص خبر ترجیحاً حداقل 1200px برای Discover؛ تضمین نمایش نیست.

## 10. WordPress Migration Contract (Phase 2)

| Static source | Target پیشنهادی |
|---|---|
| layout/header.html، footer.html | header.php، footer.php |
| layout/head.html | Head theme و wp_head؛ جلوگیری از metadata تکراری |
| vehicles/vehicle-card.html | template-parts/vehicles/vehicle-card.php |
| sales/sale-card.html | template-parts/sales/sale-card.php |
| news/news-card.html | template-parts/news/news-card.php |
| home/*.html | template-parts/home/*.php |
| shared/* و forms/* | template-parts متناظر در صورت reuse |
| styles و scripts | assets قابل استفاده مجدد؛ enqueue در فاز دوم |

Vehicle و Sale به CPT پیشنهادی و News به native posts؛ taxonomy مطابق قرارداد فیلتر. URLها و slugها حفظ و rewrite جداگانه تست شوند. HTML معنایی، کلاس‌ها و data hooks ثابت بمانند؛ داده static به ورودی معتبر و escaped تبدیل شود. مدل محتوا و رفتار تجاری مستقل از Theme بررسی شود. نوع نهایی Theme، plugin محتوا، ابزار فرم و backend هنوز تصمیم اجرایی فاز دوم‌اند. هیچ PHP یا WordPress در فاز اول نصب/ایجاد نمی‌شود.

## 11. ترتیب توسعه و وابستگی‌ها

| مرحله | خروجی | پیش‌نیاز / Gate |
|---|---|---|
| 1 | Foundations | بررسی سورس جاری، تأیید روش include/MPA و مجوز اجرا |
| 2 | Layout و Shared پایه | tokens، navigation، metadata، لینک‌ها |
| 3 | Vehicle components | داده رسمی، taxonomy و قرارداد وضعیت |
| 4 | Sales و Purchase Inquiry | رابطه مدل/طرح، تاریخ رسمی، تماس واقعی و ایمنی فرم |
| 5 | Homepage composition | اجزای خودرو/فروش، طرح ۵ و محتوای شرکت؛ برای Latest News از NWS-01 استفاده شود |
| 6 | News و صفحات ثانویه | محتوای رسمی؛ NWS-01 پیش از تکمیل HP-09 آماده شود |
| 7 | Integration و QA | هر ۱۴ قالب، build، regression و gate انتشار |

ترتیب وابستگی است نه تخمین زمان. اجزای مورد نیاز زودتر از بسته مصرف‌کننده آماده شوند؛ P1 به معنی حذف از تحویل کامل نیست.

## 12. Acceptance Criteria و Definition of Done

علاوه بر AC هر ردیف و قواعد §4، آزمون‌های زیر برای هر کامپوننت مرتبط ثبت شوند. وضعیت اولیه همه Not Run است.

| Test ID | آزمون | معیار پذیرش |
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

DoD: قرارداد و AC مستقل، پیاده‌سازی پس از مجوز، review، تست Pass/Fail/Not Run با شواهد، رفع نقص بحرانی، عدم Scope Creep، و Build موفق. تأیید این سند به معنای Pass شدن هیچ آزمونی نیست.

## 13. Risk Register و تصمیمات باز

| Risk / Open item | اثر | کنترل / Gate |
|---|---|---|
| روش include و MPA نامشخص | بالا | نمونه dev/build، HMR، nested path و Tailwind detection؛ ADR و تأیید قبل از اجرا |
| تکثیر markup یا داده خودرو | بالا | منبع مشترک و کنترل consistency؛ بدون template engine بزرگ |
| اسلایدر و Sticky CTA سنگین یا مزاحم | بالا | no autoplay، reduced motion، focus و بودجه رسانه |
| فرم نمایشی گمراه‌کننده | بالا | §7.2؛ تماس واقعی، عدم ارسال؛ تصمیم جدا برای تغییر نمایش عمومی |
| محتوای رسمی/لوگو/تصویر/تماس ناقص | بالا | مالک محتوا و تأیید پیش از انتشار |
| icon library و جزئیات typography/radius/shadow | متوسط | بررسی Figma و مجوز؛ بدون نصب یا طراحی جدید |
| طراحی صفحات داخلی | متوسط | Page Specifications و تأیید مستقل بصری |
| دامنه و Hosting نهایی | بالا | canonical/robots/sitemap و 404 پس از تأیید |

موارد خارج Scope: Search در فاز اول، Comparison، Dealership page، صفحات مستقل برند/فیلتر، پرداخت، CMS/API/Backend، پنل و ثبت Lead واقعی. تغییرات مهم با Change Request و ADR در صورت اثر معماری.

## 14. کنترل تغییرات و مرحله بعد

این نسخه فقط سند COMPONENTS.md است. مسیر فایل‌ها و hookهای پیشنهادی به معنی ایجاد فایل یا انتخاب ابزار نیست. سورس جاری و Figma زنده در این مرحله ممیزی نشده‌اند؛ هیچ Build یا تست اجرایی انجام نشده است. پیش از اجرا بررسی سورس، فهرست فایل‌های تغییر، ریسک و مجوز صریح لازم است.

مرحله بعد پیشنهادی: PAGE_SPECIFICATIONS.md برای ۱۴ قالب (هدف، محتوا، composition، رفتار، SEO و AC)، سپس ACCEPTANCE_CRITERIA.md و DEVELOPMENT_PLAN.md. این مراحل هنوز تأیید نشده‌اند.

| Version | Date | Change |
|---|---|---|
| 1.0 | 2026-12-29 | ثبت تأیید CMP-D01…16؛ Registry، قراردادها، Page Mapping، QA و WordPress readiness |
