# DEVELOPMENT_PLAN — برنامه توسعه وب‌سایت پاژن خودرو

| مشخصه | مقدار |
|---|---|
| نسخه | 1.0 |
| تاریخ | 2026-12-29 |
| وضعیت | تصمیمات DEV-D01 تا DEV-D20 مصوب؛ اجرای کار آغاز نشده |
| فاز | Phase 1 — WordPress-Ready Static HTML |
| فناوری | HTML5, Tailwind CSS v4, Vanilla JavaScript, Vite, Git |
| مالک پذیرش | مالک محصول / کارفرما |

## 1. هدف و مبنای برنامه

تحویل ۱۴ نوع قالب صفحه فارسی، واکنش‌گرا، RTL، قابل نگهداری، قابل Build و آماده تبدیل به Custom WordPress Theme. اولویت تجاری: جذب مشتری، معرفی خودرو و شرایط فروش، ورودی ارگانیک و اعتمادسازی. این سند برنامه اجرا است، نه مجوز تغییر سورس یا انتشار.

### 1.1 مراجع کنترل‌شده

| سند | نقش در برنامه |
|---|---|
| PROJECT_CONTEXT.md | قواعد پروژه و مجوز تغییر |
| PROJECT_SCOPE.md | محدوده و اولویت |
| COMPETITOR_ANALYSIS.md | شواهد و نیازهای رقابتی |
| HOMEPAGE_SPEC-v1.1.md | مرجع جاری صفحه اصلی؛ جایگزین نسخه پیشین برای اجرا |
| USER_JOURNEY.md | UJ-01…06 |
| PRD-v1.0.md | نیازمندی محصول و PG-01…14 |
| SITEMAP.md | مسیرها و قرارداد URL |
| SEO_REQUIREMENTS.md | SEO-D01…08 و انتشار |
| ARCHITECTURE.md | ARCH-D01…16 و معماری WordPress-ready |
| FRONTEND_STANDARDS.md | FE-D01…16؛ نام فایل موجود FRONTEND_STANDARDS (1).md |
| COMPONENTS.md | CMP-D01…16 و Registry |
| PAGE_SPECIFICATIONS.md | PS-D01…20 |
| ACCEPTANCE_CRITERIA.md | QA-D01…20، AC و G1…G6 |

نسخه قدیمی HOMEPAGE_SPEC.md صرفاً سابقه است. تعارض احتمالی مستندات باید پیش از اجرای Task به مالک محصول ارجاع شود؛ این برنامه هیچ سندی را بازنویسی نمی‌کند. هدف WordPress فاز دوم مطابق معماری مصوب است؛ همگام‌سازی اسناد قدیمی در Change Request مستقل.

## 2. Decision Register

| ID | تصمیم مصوب |
|---|---|
| DEV-D01 | توسعه در هشت Sprint متوالی |
| DEV-D02 | بررسی Git و سورس جاری پیش از آغاز |
| DEV-D03 | تدوین و تأیید AGENTS.md پیش از کدنویسی |
| DEV-D04 | Technical Spike برای MPA و HTML includes قبل از انتخاب ابزار |
| DEV-D05 | Foundation قبل از صفحات |
| DEV-D06 | Shared Components قبل از صفحات |
| DEV-D07 | خودرو و فروش قبل از Homepage |
| DEV-D08 | حفظ طراحی مصوب Homepage |
| DEV-D09 | تأیید بصری صفحات داخلی پیش از پیاده‌سازی بصری |
| DEV-D10 | تکمیل هر ۱۴ قالب در فاز اول |
| DEV-D11 | Git سبک با branch کوتاه‌عمر |
| DEV-D12 | Conventional Commits |
| DEV-D13 | شناسه و وضعیت مستقل Task |
| DEV-D14 | پذیرش مستقل هر Sprint |
| DEV-D15 | QA و Regression مستمر |
| DEV-D16 | SEO و Performance مستمر |
| DEV-D17 | ذخیره زمانی ریسک ۲۰٪ |
| DEV-D18 | کنترل محدوده با Change Request |
| DEV-D19 | تفکیک تحویل قالب از انتشار عمومی |
| DEV-D20 | WordPress پس از پذیرش فاز اول و مجوز مستقل |

## 3. محدوده و Page Registry

| ID | قالب | URL | Priority | Sprint |
|---|---|---|---|---|
| PG-01 | Homepage | / | P0 | 4 |
| PG-02 | Vehicles Listing | /vehicles/ | P0 | 3 |
| PG-03 | Vehicle Detail | /vehicles/{brand-model}/ | P0 | 3 |
| PG-04 | Sales Listing | /sales/ | P0 | 3 |
| PG-05 | Sale Detail | /sales/{slug}/ | P0 | 3 |
| PG-06 | About | /about/ | P0 | 5 |
| PG-07 | Contact | /contact/ | P0 | 5 |
| PG-08 | Purchase Inquiry | /purchase-inquiry/ | P0 | 5 |
| PG-09 | 404 | /404.html | P0 | 5 |
| PG-10 | News Listing | /news/ | P1 | 5 |
| PG-11 | News Detail | /news/{slug}/ | P1 | 5 |
| PG-12 | Services | /services/ | P1 | 5 |
| PG-13 | FAQ | /faq/ | P1 | 5 |
| PG-14 | Privacy Policy | /privacy-policy/ | P1 | 5 |

۱۴ قالب به معنی ۱۴ URL نهایی نیست. P1 نیز برای تحویل کامل الزامی است. Search در P2؛ مقایسه، نمایندگی مستقل، صفحات مستقل برند/تیپ/ترکیب فیلتر، Terms، CMS، Backend، API، پرداخت و فرم عملیاتی خارج از فاز اول هستند. تنها دفتر مرکزی؛ زبان فارسی؛ خودروهای سواری؛ برندهای قابل توسعه؛ قیمت تابع داده واقعی.

## 4. مدل اجرا و زمان‌بندی

| Sprint | بسته کاری | روز کاری | وزن پیشرفت | وابستگی اصلی |
|---|---|---:|---:|---|
| 0 | Project Readiness | 1–2 | 5% | دسترسی سورس و مالک تصمیم |
| 1 | Foundation | 1–2 | 10% | S0 |
| 2 | Shared Components | 2–3 | 15% | S1 |
| 3 | Vehicles & Sales | 3–5 | 20% | S2، طراحی داخلی مصوب |
| 4 | Homepage | 3–4 | 15% | S3، Figma مصوب |
| 5 | Remaining Pages | 3–5 | 15% | S2–4، طراحی داخلی مصوب |
| 6 | Integration / SEO / Performance | 2–3 | 10% | همه قالب‌ها |
| 7 | QA & Delivery | 2–3 | 10% | S6 |
| مجموع پایه | | 17–27 | 100% | |

ذخیره ریسک ۲۰٪ با گردکردن رو به بالا: ۴ تا ۶ روز؛ مجموع ۲۱ تا ۳۳ روز کاری. مبنای برنامه‌ریزی پیشنهادی ۳۰ روز کاری، نه تعهد تحویل. فرض: یک توسعه‌دهنده، اجرای عمدتاً ترتیبی، دسترسی به ابزار و محتوای لازم. انتظار برای تأیید کارفرما، تولید محتوای رسمی، طراحی جدید، انتشار عمومی و WordPress در تخمین منظور نشده‌اند. پس از S0 تخمین بازبینی می‌شود. وزن‌ها شاخص مدیریتی‌اند نه درصد ساعات واقعی؛ وزن هر Sprint فقط پس از پذیرش آن ثبت می‌شود.

## 5. Sprint 0 — Project Readiness

هدف: جلوگیری از شروع توسعه بر مبنای Snapshot قدیمی یا تصمیمات باز. ۱–۲ روز؛ وزن ۵٪.

| Task | خروجی / معیار پذیرش | وابستگی |
|---|---|---|
| DEV-001 | بررسی Git status، branch، commit و فایل‌های جاری؛ ثبت baseline | دسترسی repo |
| DEV-002 | inventory سورس، package.json، lockfile، Vite config و ساختار صفحات | 001 |
| DEV-003 | اجرای Build baseline با محیط موجود و ثبت log یا blocker؛ بدون نصب خودکار | 002 |
| DEV-004 | Spike ورودی‌های MPA و build-time includes؛ مقایسه سادگی، watch/build و WP readiness | 002 |
| DEV-005 | ثبت ADR پیشنهادی ابزار و ساختار؛ اخذ تأیید قبل از تغییر | 004 |
| DEV-006 | تدوین AGENTS.md برای قواعد اجرا و تأیید آن | اسناد مصوب |
| DEV-007 | تدوین DEVELOPMENT_BACKLOG.md، وابستگی، AC و وضعیت اولیه | 001–006 |
| DEV-008 | بررسی دسترسی Figma، فونت و مجوز، محتوا و طراحی داخلی؛ ثبت موانع | مالک محصول |

**Exit:** baseline و تصمیمات مسدودکننده Foundation روشن، AGENTS و ADR تأیید، Backlog آماده. هیچ Build موفقی از پیش فرض نمی‌شود. اگر ابزار موجود نیست، درخواست مجوز جداگانه.

## 6. Sprint 1 — Foundation

هدف: زیرساخت مشترک MPA و خروجی استاتیک. ۱–۲ روز؛ وزن ۱۰٪.

| Task | خروجی / معیار پذیرش | وابستگی |
|---|---|---|
| DEV-101 | MPA inputs مطابق ADR؛ صفحات مستقل بدون SPA fallback | S0 |
| DEV-102 | HTML partials در Build؛ بدون fetch یا iframe برای layout | 101 |
| DEV-103 | Tailwind v4 pipeline؛ بدون CDN در Production | 101 |
| DEV-104 | @theme و Design Tokens مطابق Figma مصوب؛ بدون هویت جدید | 103 |
| DEV-105 | Vazirmatn محلی WOFF2، مجوز و fallback | 104، فایل فونت |
| DEV-106 | RTL، logical properties، typography و mobile-first | 104–105 |
| DEV-107 | قرارداد assets، SVG، تصاویر responsive و نام‌گذاری | 101 |
| DEV-108 | Document Head قابل استفاده مجدد؛ metadata اختصاصی و سیاست staging | 102 |
| DEV-109 | Build مسیرهای nested، لینک assets و خروجی dist | 101–108 |

**Exit / G1:** AC-01…05، Build log، inventory، review و ADR؛ HTML مستقل، CSS/JS build شده، بدون وابستگی غیرمجاز. Canonical نهایی تا تعیین دامنه باز است.

## 7. Sprint 2 — Shared Components

هدف: جلوگیری از تکرار Layout و تعاملات. ۲–۳ روز؛ وزن ۱۵٪.

| Task | خروجی / معیار پذیرش | وابستگی |
|---|---|---|
| DEV-201 | Header و Container مشترک؛ semantic landmarks | S1 |
| DEV-202 | Desktop Navigation با مسیرهای مصوب | 201 |
| DEV-203 | Mobile Navigation؛ keyboard، focus و fallback | 201–202 |
| DEV-204 | Footer مشترک؛ تماس و لینک‌های معتبر | 201 |
| DEV-205 | Breadcrumb و قرارداد Schema مبتنی بر داده واقعی | 201 |
| DEV-206 | Button، Link و Icon؛ نام دسترس‌پذیر و focus | S1 |
| DEV-207 | Section Heading و hierarchy | S1 |
| DEV-208 | Status Badge با متن، نه فقط رنگ | 206 |
| DEV-209 | Form Field، Select، Textarea و Validation؛ label و خطا | 206 |
| DEV-210 | Empty State با مسیر بازیابی | 206 |
| DEV-211 | Responsive Image؛ dimensions، alt، srcset/sizes | S1 |
| DEV-212 | Purchase CTA و Contact Actions؛ مقصد معتبر | 206 |
| DEV-213 | Skip Navigation و قرارداد focus | 201 |
| DEV-214 | Accordion، Tabs و Carousel Controls مشترک؛ fallback و reduced motion | 206 |

**Exit:** LAY و SHR Registry مرتبط، reuse، RTL، keyboard، no-JS و regression؛ پذیرش G2 برای کل Registry پس از تکمیل کامپوننت‌های تخصصی در S3–5 ثبت می‌شود، نه صرفاً این Sprint.

## 8. Sprint 3 — Vehicles & Sales

هدف: پیاده‌سازی هسته تجاری قبل از Homepage. ۳–۵ روز؛ وزن ۲۰٪. پیش‌نیاز: طراحی بصری داخلی مصوب و داده یا fixture مجاز.

| Task | خروجی / معیار پذیرش | وابستگی |
|---|---|---|
| DEV-301 | Vehicle Card؛ نام، تصویر، قیمت/وضعیت معتبر | S2 |
| DEV-302 | Vehicle Grid و empty state | 301 |
| DEV-303 | Vehicle Filter؛ brand/body/powertrain، AND، reset، count و no-JS | 302 |
| DEV-304 | Vehicle Gallery؛ تصاویر responsive و کنترل قابل دسترس | S2 |
| DEV-305 | Specs و Features؛ محتوای مستقیم HTML | S2 |
| DEV-306 | Price و Availability؛ مطابق قواعد PRD، بدون قیمت ساختگی | 301 |
| DEV-307 | Sale Card و List | S2 |
| DEV-308 | Sale Status و Dates؛ active/upcoming/archive | 307 |
| DEV-309 | Conditions و Payment Table در صورت داده واقعی | 308 |
| DEV-310 | Related Vehicles/Sales و Purchase Actions؛ رابطه معتبر | 301،307 |
| DEV-311 | PG-02 Vehicles Listing | 301–303،306 |
| DEV-312 | PG-03 Vehicle Detail | 304–306،310 |
| DEV-313 | PG-04 Sales Listing | 307–308 |
| DEV-314 | PG-05 Sale Detail | 308–310 |
| DEV-315 | آزمون وضعیت داده، لینک‌های بین خودرو/فروش و قرارداد زمینه خرید | 311–314 |

**Exit:** چهار قالب، VEH/SAL Registry، AC-PG مرتبط و UJ-01…03 در بخش قابل تست. فیلتر یک مقدار در هر محور، پارامتر نامعتبر نادیده گرفته شود، canonical به /vehicles/؛ بدون JS همه کارت‌ها قابل مشاهده. فروش منقضی در صورت ارزش محتوایی حفظ شود. لینک‌های مقصد Sprintهای بعدی تا Integration به عنوان وابستگی باز ثبت می‌شوند، نه PASS نهایی.

## 9. Sprint 4 — Homepage

هدف: ترکیب کامپوننت‌های موجود مطابق طرح ۵ مصوب (ترکیب ۱ و ۳). ۳–۴ روز؛ وزن ۱۵٪. مرجع HOMEPAGE_SPEC v1.1 و Figma مصوب؛ بدون بازطراحی.

| Task | بخش / معیار پذیرش | وابستگی |
|---|---|---|
| DEV-401 | HP-01 Header؛ reuse | 201–203 |
| DEV-402 | HP-02 Hero؛ ۱–۳ اسلاید دستی، بدون autoplay، LCP بهینه | 211،214 |
| DEV-403 | HP-03 Brand Showcase؛ برند واقعی، بدون صفحه مستقل جدید | S2 |
| DEV-404 | HP-04 Vehicle Showcase؛ tabs و ۳–۶ خودرو یا کمتر بر اساس موجودی | S3،214 |
| DEV-405 | HP-05 Sales Offers؛ حداکثر ۳ طرح معتبر | S3 |
| DEV-406 | HP-06 About Us؛ محتوای تأییدشده | مالک محتوا |
| DEV-407 | HP-07 Why Us؛ بدون ادعای ساختگی | مالک محتوا |
| DEV-408 | HP-08 After-sales Services؛ اطلاعات واقعی | مالک محتوا |
| DEV-409 | NWS-01 News Card مشترک برای HP-09 و PG-10 | S2 |
| DEV-410 | HP-09 Latest News؛ حداکثر ۳ خبر | 409 |
| DEV-411 | HP-10 Purchase CTA؛ Mobile Sticky CTA فقط Homepage | 212 |
| DEV-412 | HP-11 Footer؛ reuse | 204 |
| DEV-413 | PG-01 composition، responsive و تطابق Figma | 401–412 |

**Exit:** هر ۱۱ بخش، ترتیب مصوب، HP:AC، کنترل keyboard و no-JS، بدون پوشاندن محتوا توسط sticky CTA. داده نمونه فقط محیط محافظت‌شده. لینک مقصدهای باقیمانده در S5 تکمیل شود.

## 10. Sprint 5 — Remaining Pages

هدف: تکمیل ۱۴ قالب و مسیرهای کاربر. ۳–۵ روز؛ وزن ۱۵٪. طراحی داخلی و محتوای مورد نیاز قبل از اجرای بصری تأیید شود.

| Task | خروجی / معیار پذیرش | وابستگی |
|---|---|---|
| DEV-501 | PG-06 About؛ معرفی واقعی شرکت | S2 |
| DEV-502 | PG-07 Contact؛ تماس واقعی، لینک نقشه، بدون embed | S2 |
| DEV-503 | PG-08 Purchase Inquiry؛ فرم نمایشی ایمن، زمینه vehicle/sale معتبر، تماس جایگزین | 209،212،S3 |
| DEV-504 | PG-09 404؛ مسیر بازیابی، noindex؛ HTTP 404 واقعی در میزبان نهایی | S2 |
| DEV-505 | News Registry با reuse NWS-01 | 409 |
| DEV-506 | PG-10 News Listing؛ ترتیب نزولی، بدون دسته‌بندی یا pagination جدید | 505 |
| DEV-507 | PG-11 News Detail؛ محتوای HTML، تاریخ و تصویر واقعی | 505 |
| DEV-508 | PG-12 Services؛ خدمات واقعی | S2 |
| DEV-509 | PG-13 FAQ؛ details/summary بومی و قابل دسترس | 214 |
| DEV-510 | PG-14 Privacy Policy؛ مطابق رفتار واقعی قالب | مالک محتوا،503 |
| DEV-511 | تکمیل لینک‌ها، تمام Registry و UJ-01…06 | S3–5 |

**Exit / G2 و G3:** تمام Registry و ۱۴ قالب، AC-06/07، CMP-QA، AC-PG، HP:AC و UJ. فرم نمایشی هیچ ارسال، ذخیره، انتقال PII یا پیام موفقیت جعلی ندارد، حتی با JS خاموش؛ فقط اعتبارسنجی محلی مجاز. Purchase Inquiry در تمام پارامترها noindex است. G3 شامل گزارش حالت‌های داده و fallback است.

## 11. Sprint 6 — Integration, SEO & Performance

هدف: کنترل نهایی کیفیت یکپارچه؛ SEO و Performance از S1 اعمال می‌شوند. ۲–۳ روز؛ وزن ۱۰٪.

| Task | خروجی / معیار پذیرش | وابستگی |
|---|---|---|
| DEV-601 | Internal linking، breadcrumb و crawl inventory | S5 |
| DEV-602 | Title/description اختصاصی و H1/hierarchy | S5 |
| DEV-603 | Canonical و indexability؛ تفکیک staging/production | دامنه برای نسخه نهایی |
| DEV-604 | Open Graph و تصویر اشتراک | محتوای واقعی |
| DEV-605 | JSON-LD معتبر و منطبق با محتوای قابل مشاهده | داده واقعی |
| DEV-606 | Image SEO، ابعاد، alt، lazy خارج viewport، تصویر Discover ترجیحاً ≥1200px | assets |
| DEV-607 | فونت، preload انتخابی و WOFF2 budget | S1 |
| DEV-608 | CSS/JS budget و حذف کد غیرضروری بدون refactor نامرتبط | Build |
| DEV-609 | بررسی LCP/CLS و شاخص‌های آزمایشگاهی تعامل | Build |
| DEV-610 | Lighthouse موبایل حداقل سه اجرا، گزارش میانه | محیط ثابت |
| DEV-611 | robots policy؛ جلوگیری از index staging | محیط deploy |
| DEV-612 | sitemap inventory؛ XML نهایی فقط پس از دامنه و URL قطعی | 601،603 |
| DEV-613 | Crawl و بررسی schema، duplicate، redirect و لینک شکسته | 601–612 |

**Exit:** شواهد SEO و Performance در سطح قالب، موارد Production-only جداگانه BLOCKED؛ بدون canonical یا sitemap ساختگی. Schema فقط در صورت انطباق واقعی و بدون وعده Rich Results یا Discover.

## 12. Sprint 7 — QA & Delivery

هدف: تحویل قابل بازگشت و مستند. ۲–۳ روز؛ وزن ۱۰٪.

| Task | خروجی / معیار پذیرش | وابستگی |
|---|---|---|
| DEV-701 | Functional و edge cases همه قالب‌ها | S6 |
| DEV-702 | Responsive/RTL در ماتریس مصوب و لبه breakpoint | 701 |
| DEV-703 | Chrome، Firefox، Edge، Safari و موبایل؛ ثبت نسخه و دستگاه | محیط تست |
| DEV-704 | WCAG 2.2 AA؛ keyboard، focus، contrast، zoom، screen reader، reduced motion | 701 |
| DEV-705 | HTML validation، console و broken links | Build |
| DEV-706 | no-JS و امنیت فرم نمایشی؛ عدم ارسال یا ذخیره PII | 503 |
| DEV-707 | Regression و UJ-01…06؛ رفع defect و retest | 701–706 |
| DEV-708 | WordPress readiness و URL parity mapping | ARCHITECTURE |
| DEV-709 | Production build نهایی و manifest سورس/خروجی | 707–708 |
| DEV-710 | README، CHANGELOG و راهنمای Build/deploy؛ تغییر اسناد با مجوز | 709 |
| DEV-711 | QA evidence، محدودیت‌ها و sign-off G4/G5 | 701–710 |
| DEV-712 | چک‌لیست G6، rollback و مسئول پایش؛ اجرا فقط با مجوز انتشار | G5، دامنه/هاست/محتوا |

**Exit:** G4 و G5 مطابق ACCEPTANCE_CRITERIA؛ همه P0/P1 پذیرفته، صفر S0/S1، سایر defectها مطابق سیاست مصوب. G6 جداست و ممکن است BLOCKED بماند. هیچ تستی در زمان تدوین این سند اجرا نشده است.

## 13. Dependency Map و مسیر بحرانی

```text
S0 Readiness → S1 Foundation → S2 Shared → S3 Vehicle/Sales
                                                ↓
                                       S4 Homepage → S5 Remaining
                                                          ↓
                                             S6 Integration → S7 QA → G5
                                                                         ↓
                                                    G6 (با مجوز انتشار مستقل)
```

- تأیید طراحی داخلی پیش از S3/S5؛ آماده‌سازی محتوا و دریافت تأیید می‌تواند همزمان با Foundation انجام شود، اما توسعه بصری بدون تأیید ممنوع است.
- NWS-01 قبل از HP-09؛ فرم خرید و مقصدهای مرتبط تا S5؛ روابط بین صفحات تا S6 کنترل نهایی شوند.
- G2 کل Registry پیش از G3؛ G4 پس از G3؛ G5 پس از G1…G4؛ G6 پس از G5 و پیش‌نیازهای Production.
- این مسیر بحرانی کیفی بر مبنای اجرای ترتیبی است؛ CPM عددی تا تخمین تفصیلی Taskها در Backlog محاسبه نشده است.

## 14. Definition of Ready و مدیریت Task

هر Task باید ID، عنوان، Sprint، priority، نیازمندی/AC مرجع، وابستگی، فایل‌های مرتبط، تخمین، مسئول، ریسک، وضعیت و evidence داشته باشد. Priority از PRD به ارث می‌رسد؛ زیرساخت مشترک مسدودکننده P0 محسوب می‌شود. تمام Taskها در این سند برنامه‌ریزی‌شده‌اند، نه انجام‌شده.

| وضعیت | تعریف |
|---|---|
| Backlog | تعریف شده، هنوز آماده اجرا نیست |
| Ready | نیازمندی و AC روشن، سورس بررسی و مجوز اجرا ثبت شده |
| In Progress | اجرای محدود در جریان |
| Review | diff و انطباق فنی در بررسی |
| QA | آزمون و ثبت evidence |
| Done | DoD و پذیرش کامل |
| Blocked | مانع مشخص با مالک رفع و شرط خروج |

جریان: Backlog → Ready → In Progress → Review → QA → Done. شکست Review/QA به In Progress بازمی‌گردد؛ Blocked از هر وضعیت قابل ثبت است. شروع هر Task نیازمند بررسی سورس جاری، تعیین فایل‌ها، شرح تغییر، ریسک/وابستگی و تأیید صریح است. تأیید این برنامه جایگزین مجوز اجرا نیست.

## 15. Git، ADR و کنترل تغییرات

- main شاخه پایدار؛ شاخه‌های کوتاه‌عمر مانند `feat/DEV-301-vehicle-card` و `fix/DEV-706-demo-form`؛ بدون develop دائمی مگر با تصمیم جدید.
- Conventional Commits مانند `feat(vehicles): add vehicle card`؛ commit کوچک، قابل review و قابل بازگشت. merge فقط پس از review و QA متناسب؛ تغییرات محلی کاربر حفظ شوند.
- ADR شامل context، گزینه‌ها، تصمیم، پیامد، وضعیت و تاریخ؛ تصمیم ابزار MPA/includes در S0؛ هیچ پکیج جدید، حذف قابلیت یا refactor گسترده بدون مجوز.
- Change Request شامل شرح، دلیل تجاری، اولویت، اثر Scope/زمان/هزینه/SEO/Performance/WP، وابستگی، گزینه جایگزین، تصمیم مالک محصول و نسخه اسناد متأثر است. تا تصویب، Backlog جدید خارج از baseline است.
- ذخیره ریسک برای رفع ریسک و عدم قطعیت است، نه اضافه کردن قابلیت خارج از Scope.

## 16. QA و معیارهای پذیرش مشترک

مرجع قطعی ACCEPTANCE_CRITERIA.md است؛ این جدول خلاصه اجرایی است و جایگزین کاتالوگ AC نیست.

| حوزه | معیار |
|---|---|
| Responsive | 320، 375، 390، 768، 1024، 1440px و لبه breakpoint؛ RTL، بدون overflow ناموجه |
| Browser | Chrome، Firefox، Edge، Safari و موبایل؛ نسخه واقعی ثبت شود |
| Accessibility | WCAG 2.2 AA؛ تست خودکار و دستی، keyboard/focus/contrast/zoom/screen reader/reduced motion |
| HTML/JS | Semantic HTML، H1، Console بدون خطای مؤثر، no-JS fallback، لینک معتبر |
| SEO | metadata، canonical/indexability، OG، schema، breadcrumb، crawl، sitemap/robots نهایی در G6 |
| CSS اولیه gzip | ≤35 KB |
| JS اولیه gzip | ≤50 KB |
| WOFF2 اولیه مجموع | ≤150 KB |
| Hero اولیه | ≤300 KB |
| انتقال اولیه cache سرد | ≤800 KB |
| Lighthouse | Performance ≥90، Accessibility ≥95، Best Practices ≥95، SEO=100 در صفحات قابل اعمال؛ میانه حداقل ۳ اجرای موبایل |
| CWV میدانی | LCP ≤2.5s، INP ≤200ms، CLS ≤0.1 در صدک 75 پس از داده کافی؛ TBT معادل INP نیست |
| ایمنی فرم | عدم ارسال/ذخیره/انتقال اطلاعات، حتی بدون JS؛ noindex و تماس جایگزین |
| WP readiness | partials، content HTML، URL mapping، بدون وابستگی runtime به ابزار Build |

تست Performance با دستگاه/شبکه/viewport ثابت و cache مشخص، بدون دوباره‌شماری انتقال؛ هر استثنا مطابق سیاست QA نیازمند ثبت و تأیید است. وضعیت آزمون‌ها PASS / FAIL / BLOCKED / NOT RUN / N/A؛ N/A فقط با دلیل. هیچ آزمونی اکنون PASS اعلام نشده است. شدت S0…S4 مطابق سند QA؛ S0/S1 مانع تحویل، S2 فقط طبق سیاست پذیرش مصوب و با ثبت اثر و تأیید. عدم امکان تست Safari یا محیط Production معادل PASS نیست.

### 16.1 Definition of Done

- Scope و diff تأیید، Build موفق، AC مرتبط با evidence، review کامل.
- HTML، Console، لینک، responsive/RTL، accessibility، SEO و performance متناسب با تغییر.
- Regression مصرف‌کنندگان و مسیرهای حیاتی؛ رفع یا ثبت defect مطابق سیاست.
- commit قابل بازگشت، محدودیت‌ها و تصمیمات باز ثبت؛ QA و مالک پذیرش تأیید کرده‌اند.

### 16.2 گزارش Sprint

در پایان هر Sprint: خروجی مورد انتظار/واقعی، Taskهای Done و Blocked، AC و evidence، defectها، زمان مصرف‌شده، تغییرات تخمین، وابستگی Sprint بعد و تصمیم پذیرش. پذیرش Sprint با Gate انتشار یکی نیست. پیشرفت = مجموع وزن Sprintهای پذیرفته‌شده؛ درصد درون Sprint در Backlog جدا گزارش شود. وضعیت اولیه: ۰٪ پیشرفت اجرایی بر مبنای این برنامه؛ وضعیت واقعی سورس هنوز بررسی نشده است.

## 17. Release Gates و اقلام تحویل

| Gate | شرط خروج | شواهد |
|---|---|---|
| G1 Foundation | معماری، ابزار، Build و استاندارد پایه | AC-01…05، ADR، log، inventory |
| G2 Component | کل Registry و قرارداد مشترک | AC-06، CMP-QA-01…14، variant/fallback |
| G3 Page | ۱۴ قالب و UJ-01…06 | AC-07، AC-PG، HP:AC، UJ، page report |
| G4 Quality | کیفیت یکپارچه روی Build | AC-08…19، گزارش QA و موارد Production-only |
| G5 Template Delivery | G1…G4، P0/P1، defect policy و WP readiness | AC-20/QA-20-01، manifest، نسخه، evidence و sign-off |
| G6 Production Release | G5، دامنه/هاست/محتوا/Privacy و مجوز انتشار | QA-20-02، SEO checklist، smoke، rollback |

اقلام G5: سورس نسخه‌دار، dist استاتیک، manifest مسیرها و assets، راهنمای Build/deploy، README/CHANGELOG، ADRهای تأییدشده، گزارش QA و Performance، فهرست محدودیت‌ها و موارد باز، mapping WordPress. ایجاد یا تغییر هر فایل در زمان اجرا نیازمند مجوز مربوطه است.

G6: HTTPS و host/base قطعی، محتوای واقعی و تأیید مالک، حذف fixture، canonical/robots/sitemap نهایی، HTTP 404 واقعی، redirect و URL parity، smoke و نسخه rollback، تأیید کارفرما. در صورت شکست smoke انتشار متوقف یا rollback شود. پس از انتشار: Search Console، ارسال sitemap، URL inspection، crawl/404/CWV؛ Analytics فقط با بررسی و مجوز. اگر انتشار عمومی پس از WordPress باشد G6 در همان زمان اجرا می‌شود.

## 18. Risk Register

ارزیابی کیفی اولیه است؛ احتمال و اثر در S0 بازبینی می‌شوند. مالک‌ها نقش پیشنهادی هستند و انتساب فردی نیازمند تأیید است.

| ID | ریسک | احتمال/اثر | کنترل و شرط رفع | مالک نقش |
|---|---|---|---|---|
| R-01 | اختلاف Snapshot با repo جاری | متوسط/زیاد | inventory و baseline قبل از تغییر | Frontend |
| R-02 | انتخاب نادرست MPA/includes | متوسط/زیاد | Spike و ADR، build nested و watch | Architect |
| R-03 | تأخیر تأیید طراحی داخلی | زیاد/زیاد | تأیید قبل از S3/S5؛ توقف اجرای بصری | Product/کارفرما |
| R-04 | داده رسمی خودرو/فروش/شرکت ناقص | زیاد/زیاد | content inventory و مالک؛ fixture فقط محافظت‌شده | Content |
| R-05 | دوباره‌کاری مهاجرت WP | متوسط/زیاد | partials، mapping و review در هر Sprint | Architect |
| R-06 | Scope creep | متوسط/زیاد | Change Request و بازتخمین | PM |
| R-07 | تصاویر سنگین یا فونت نامعتبر | متوسط/زیاد | budget، فایل و مجوز، responsive images | Frontend/Content |
| R-08 | dependency یا ابزار ناسازگار | متوسط/متوسط | بررسی lockfile و مجوز نصب | Frontend |
| R-09 | نبود Safari/device واقعی | متوسط/زیاد | برنامه تست، ثبت BLOCKED تا evidence | QA |
| R-10 | دامنه/هاست/HTTP نامشخص | زیاد/زیاد برای G6 | تفکیک G5/G6، تست میزبان نهایی | Release owner |
| R-11 | ارسال ناخواسته اطلاعات فرم | متوسط/زیاد | no-JS/security regression، منع ارسال | Frontend/QA |
| R-12 | index شدن staging یا fixture | متوسط/زیاد | access protection و noindex، بررسی قبل deploy | SEO/Release |
| R-13 | تخمین خوش‌بینانه و defectهای دیرهنگام | متوسط/زیاد | QA مستمر، ۲۰٪ buffer، بازتخمین S0 | PM/QA |

## 19. مسئولیت‌ها و وابستگی‌های خارجی

| نقش | مسئولیت |
|---|---|
| Product Owner / کارفرما | Scope، طراحی، محتوا، پذیرش و انتشار |
| PM | برنامه، Backlog، ریسک، وابستگی، Change Request |
| Frontend Architect/Developer | ADR، بررسی سورس، پیاده‌سازی مجاز، Build و review |
| SEO/Performance | الزامات، بودجه، آزمون و pre-launch |
| QA | شواهد مستقل، defect، regression و Gate |
| Content Owner | داده رسمی، قیمت/وضعیت، تصاویر، تماس و Privacy |
| Release Owner | دامنه/هاست، deploy، rollback و پایش |

یک نفر می‌تواند چند نقش داشته باشد؛ انتساب افراد و دسترسی‌ها هنوز قطعی نیست. موارد باز: سورس جاری و baseline، ابزار include/MPA، دسترسی Figma و تأیید داخلی، فایل/مجوز فونت، داده رسمی، نسخه مرورگر و محیط تست، دامنه/هاست و مسئول انتشار. موارد مربوط به G6 نباید با داده ساختگی رفع شوند.

## 20. Phase 2 — WordPress (خارج از تخمین)

پیش‌شرط: G5 پذیرفته و مجوز مستقل. تدوین WORDPRESS_ARCHITECTURE.md و WORDPRESS_MIGRATION_PLAN.md پیش از اجرا. تبدیل Layout به template parts، صفحات به template hierarchy، assets به enqueue و مدل خودرو/فروش به CPT و taxonomy طبق تصمیم فاز دوم. نگاشت URL و SEO حفظ شود؛ داده و فرم عملیاتی، PHP/WP، plugin/ACF، امنیت و Analytics نیازمند تصمیم جداگانه هستند. تست migration، URL parity، redirect، regression و Gate مستقل پیش از انتشار. این بخش مجوز نصب WordPress یا پیاده‌سازی Backend نیست.

## 21. اقدامات بعدی و تاریخچه

1. تدوین و تأیید AGENTS.md.
2. تدوین DEVELOPMENT_BACKLOG.md با Taskهای این برنامه، تخمین تفصیلی و AC دقیق.
3. شروع Sprint 0 با مجوز بررسی سورس جاری؛ هیچ تغییر سورس تا تأیید طرح تغییر.
4. بازبینی baseline و برنامه، سپس درخواست مجوز اجرای Sprint 1.

| نسخه | تاریخ | شرح |
|---|---|---|
| 1.0 | 2026-12-29 | ثبت DEV-D01…20 پس از تأیید مالک محصول؛ برنامه ۸ Sprint |

محدودیت تدوین: برنامه بر مبنای اسناد مصوب است؛ Git جاری، Build، تست‌ها و محتوای Production در این مرحله بررسی اجرایی نشده‌اند. شناسه‌های تکمیلی Task، نقش‌های مسئول و ارزیابی کیفی ریسک برای عملیاتی‌کردن تصمیمات مصوب تعریف شده‌اند و به معنی تصویب ابزار، تخصیص نیروی انسانی یا تعهد زمان نیستند. هیچ سورس، پکیج، طرح بصری یا سند دیگری تغییر نکرده است.
