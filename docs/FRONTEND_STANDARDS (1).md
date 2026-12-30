# FRONTEND_STANDARDS — استاندارد توسعه فرانت‌اند پاژن خودرو

| مشخصه | مقدار |
|---|---|
| نسخه | 1.0 — Approved |
| تاریخ | 2026-12-29 |
| مسیر پیشنهادی | `docs/FRONTEND_STANDARDS.md` |
| معماری | WordPress-Ready Static HTML / Multi-Page |
| محدوده | تمام ۱۴ قالب مصوب فاز اول |

## 1. هدف و مرجع

این سند قواعد نوشتن، بازبینی و پذیرش کد را مشخص می‌کند. مراجع: PROJECT_CONTEXT.md، PROJECT_SCOPE.md، PRD-v1.0.md، SITEMAP.md، SEO_REQUIREMENTS.md، ARCHITECTURE.md v1.0، HOMEPAGE_SPEC-v1.1.md و USER_JOURNEY.md. تصمیمات مصوب ARCH-D01 تا ARCH-D16 حفظ می‌شوند. سند حاضر استاندارد اجرایی مصوب است و مجوز تغییر سورس، نصب ابزار یا شروع WordPress نیست. در تعارض، نیازمندی مصوب و ADR معتبر ملاک است؛ تعارض باید پیش از اجرا حل شود.

## 2. Decision Register

| ID | قاعده | وضعیت |
|---|---|---|
| FE-D01 | Semantic HTML | تأیید شده |
| FE-D02 | Utility First و CSS اختصاصی محدود | تأیید شده |
| FE-D03 | Design Tokens با @theme | تأیید شده |
| FE-D04 | Vazirmatn WOFF2 دارای مجوز | تأیید؛ فایل و مجوز نیازمند بررسی |
| FE-D05 | Breakpoint پیش‌فرض Tailwind | تأیید شده |
| FE-D06 | kebab-case برای فایل‌ها | تأیید شده |
| FE-D07 | data-* برای JS hooks | تأیید شده |
| FE-D08 | SVG برای آیکن‌ها | تأیید؛ انتخاب کتابخانه باز |
| FE-D09 | CSS/Vanilla JS برای حرکت | تأیید؛ GSAP فعلاً رد شده |
| FE-D10 | عدم Runtime HTML Includes | تأیید شده |
| FE-D11 | Progressive Enhancement | تأیید شده |
| FE-D12 | مرورگرهای مدرن | تأیید؛ نسخه‌های دقیق هدف نیازمند بررسی |
| FE-D13 | Performance Budget | تأیید شده |
| FE-D14 | WordPress-Ready components | تأیید شده |
| FE-D15 | بررسی ESLint/Prettier پیش از نصب | تأیید بررسی؛ نصب مجاز نیست |
| FE-D16 | Definition of Done برای تمام صفحات | تأیید شده |

## 3. General Development Principles

- HTML5، Tailwind v4، Vanilla JS ES Modules، Vite و Git؛ بدون SPA، React، Vue، Next.js، Bootstrap، jQuery یا CDN Tailwind.
- KISS، DRY، YAGNI، Separation of Concerns؛ abstraction فقط برای نیاز واقعی. محتوای اصلی در HTML خروجی، JS برای تعامل.
- ۹ قالب P0 و ۵ قالب P1؛ قابلیت خارج Scope، از جمله Search، مقایسه، نمایندگی و Backend اضافه نشود.
- پیش از تغییر: بررسی Git جاری، فایل‌های مرتبط، طرح تغییر، ریسک و تأیید صریح. تغییر کوچک و قابل بازگشت؛ عدم دستکاری dist.

## 4. HTML5 & Semantic HTML

- UTF-8، doctype، `lang="fa" dir="rtl"`، viewport بدون محدود کردن zoom، Title و Description اختصاصی.
- یک H1 اصلی، H2/H3 منطقی، یک main، header/nav/footer و article/section متناسب با معنا. شناسه‌ها یکتا؛ DOM مطابق ترتیب خواندن و فوکوس.
- لینک برای ناوبری با href واقعی؛ button با type صریح برای عمل. از div قابل کلیک، لینک # نمایشی و کنترل تو در تو اجتناب شود.
- جدول مشخصات با caption و th/scope؛ dl برای جفت‌های ساده عنوان/مقدار؛ time با datetime معتبر. HTML معتبر و بدون خطای ساختاری.
- Breadcrumb مطابق Sitemap؛ skip link به main؛ محتوای حیاتی و لینک‌ها بدون JS قابل استفاده باشند.

## 5. Tailwind CSS v4 & CSS Architecture

- `src/styles/main.css` ورودی CSS، `theme.css` محل @theme. Tailwind با Build محلی؛ importها قبل از قواعد CSS. از ساختار v3 و config غیرضروری پرهیز شود.
- Utility First؛ کامپوننت مشترک HTML برای الگوی تکراری، CSS اختصاصی برای رفتار یا الگوی واقعاً مشترک. از @apply گسترده، !important بی‌دلیل، inline style غیرضروری و selector عمیق پرهیز شود.
- کلاس‌ها کامل و قابل اسکن باشند؛ `bg-${color}` ممنوع؛ mapping محدود به رشته‌های کامل. source detection در HTML، partialها و بعداً PHP تست شود؛ @source فقط در صورت نیاز.
- از logical utilities مانند ps/pe، ms/me، start/end و text-start استفاده شود. کلاس‌های ظاهری hook رفتاری نیستند.
- Breakpoint پیش‌فرض: sm=640، md=768، lg=1024، xl=1280، 2xl=1536 CSS px در تنظیمات پیش‌فرض؛ تعریف واقعی rem حفظ شود. پایه بدون prefix برای موبایل.

## 6. Design Tokens

مقادیر زیر از Homepage v1.1 و Architecture آمده‌اند؛ نام CSS پیشنهادی است، نه هویت بصری جدید.

| Token پیشنهادی | مقدار |
|---|---|
| --color-navy | #122136 |
| --color-deep | #0D1A2B |
| --color-gold | #E2AF61 |
| --color-gold-ink | #85510E |
| --color-ink | #152033 |
| --color-muted | #586575 |
| --color-line | #DCDDDF |
| --color-white | #FFFFFF |
| --color-surface | #F5F5F6 |
| --color-light | #E4EAF0 |
| --color-green | #1B7045 |

مقیاس فاصله مرجع 4، 8، 12، 16، 24، 32، 48، 64، 80px؛ از utilityهای متناظر استفاده شود. رنگ طلایی روی سفید برای متن بدون تست کنتراست استفاده نشود. فونت مصوب Vazirmatn WOFF2 محلی با وزن‌های پیشنهادی 400/500/700؛ فایل و مجوز باید تأیید شود. تایپ‌اسکیل، radius و shadow نهایی در COMPONENTS و با مرجع Figma تعیین شوند؛ مقادیر فرضی به‌عنوان استاندارد قطعی معرفی نشوند.

## 7. JavaScript Standards

- ES Modules، main.js برای bootstrap، ماژول‌های مستقل در `src/scripts/modules/`؛ ماژول اختصاصی فقط در صفحه لازم بارگذاری شود.
- camelCase برای متغیر/تابع، PascalCase برای class در صورت نیاز، UPPER_SNAKE_CASE برای ثابت واقعی. const پیش‌فرض، let هنگام تغییر؛ بدون var و global state غیرضروری.
- data-component و data-action نمونه hook پیشنهادی؛ init محدود به root، نبود عنصر بدون خطا، جلوگیری از listener تکراری. خطای یک تعامل نباید ناوبری را مختل کند.
- از inline handler، eval، Function و innerHTML با داده نامطمئن پرهیز؛ textContent و DOM API امن. URLSearchParams با allowlist؛ هیچ اطلاعات شخصی در URL.
- فیلتر brand/body/powertrain تک‌انتخابی، AND، reset، حالت خالی و Back/Forward؛ پارامتر نامعتبر نادیده گرفته شود. بدون JS تمام کارت‌ها و لینک‌ها حاضر باشند.
- Showcase هنگام تغییر مدل، تصویر، مشخصات، وضعیت، قیمت و CTA را همگام کند. تعداد آیتم ثابت فرض نشود. وضعیت فروش از داده معتبر، نه ساعت JS به عنوان منبع حقیقت.

## 8. Component Development & Naming

- Header/Footer/Head/Breadcrumb/Cards/CTA/Forms منبع واحد Build-time؛ نه fetch مرورگر یا iframe. ابزار include و MPA هنوز نیازمند تأیید است.
- هر component: مسئولیت، ورودی، markup، variant/state، رفتار، fallback، accessibility، وابستگی و معیار پذیرش در COMPONENTS.md.
- فایل و پوشه kebab-case؛ نمونه `vehicle-card.html`، `vehicle-filter.js`. slug مطابق Sitemap؛ ID یکتا و پایدار. data hooks مستقل از کلاس ظاهری و متن فارسی.
- حالت تک/چند، داده ناقص، خالی، عنوان طولانی و چند نمونه در صفحه تست شود. metadata مشترک نباید Title یا canonical تکراری بسازد.
- قیمت نامشخص صفر نیست؛ وضعیت نامشخص معادل موجود نیست. داده نمونه فقط توسعه؛ محتوا و تصویر واقعی پیش از انتشار.

## 9. Responsive Design & RTL

- Mobile First، Flex/Grid انعطاف‌پذیر، min-width مناسب، بدون عرض/ارتفاع ثابت غیرضروری. فریم 390/1440 Figma مرجع است نه اندازه اجباری صفحه.
- عرض‌های تست 320، 375، 390، 768، 1024، 1440 و نقاط مرزی breakpoint؛ portrait/landscape و zoom. اسکرول افقی ناخواسته ممنوع؛ جدول عریض در محفظه قابل دسترس.
- جهت DOM منطقی، bdi یا dir=ltr برای VIN، تلفن، URL و متن لاتین حسب نیاز. تاریخ شمسی نمایشی و مقدار ماشین‌خوان معتبر؛ واحد قیمت و مشخصات واضح.
- Sticky CTA فقط موبایل Homepage طبق طرح مصوب؛ safe-area، فضای انتهایی، focus و منوی modal بررسی شود. تعمیم به صفحات دیگر نیازمند تأیید.

## 10. Accessibility — WCAG 2.2 AA

- ناوبری کامل کیبورد، focus-visible، skip link، عدم focus trap مگر modal با مدیریت صحیح و خروج، Escape و بازگشت focus.
- کنتراست متن معمولی حداقل 4.5:1، متن بزرگ 3:1، مرز/وضعیت ضروری کنترل‌ها 3:1 طبق معیار مربوط. رنگ تنها نشانگر وضعیت نباشد.
- هدف لمسی پیشنهادی 44×44 CSS px؛ حداقل WCAG 2.2 AA معیار 24×24 با استثناهای استاندارد. reflow در 320 CSS px و بزرگنمایی 200% متن؛ بررسی عدم پوشش focus.
- aria-current، aria-expanded و نام قابل دسترس فقط متناسب با رفتار؛ ARIA جایگزین HTML نیست. اسلاید پنهان نباید focus بگیرد. کنترل‌ها با صفحه‌خوان تست شوند.
- فرم دارای label، توضیح و خطای مرتبط؛ پیام وضعیت فیلتر در صورت نیاز با live region مناسب و بدون اعلان آزاردهنده. تست دستی و ابزار خودکار مکمل یکدیگرند.

## 11. Images, Media, Icons & SVG

- WebP/AVIF برای عکس، SVG امن برای آیکن، PNG در صورت نیاز؛ نام انگلیسی معنادار، alt فارسی دقیق یا alt خالی برای تزئینی. منبع و مجوز دارایی ثبت شود.
- width/height یا نسبت ابعاد معتبر، srcset/sizes متناسب؛ تصویر خودرو بدون اعوجاج یا crop نامناسب. LCP در HTML، غیرlazy؛ fetchpriority high فقط برای منبع حیاتی. lazy برای خارج viewport.
- تصویر شاخص مقاله ترجیحاً حداقل 1200px؛ کارت‌ها نسخه کوچک مناسب دریافت کنند. ویدئو خودکار Hero ممنوع؛ PDF مکمل HTML است.
- SVG تزئینی aria-hidden؛ دکمه فقط آیکن دارای نام قابل دسترس. SVG خارجی نامطمئن بدون پاک‌سازی استفاده نشود. Lucide فقط پس از تأیید؛ بدون icon font یا پکیج غیرضروری.

## 12. Forms & Validation

- Purchase Inquiry فقط نمونه؛ قبل از تعامل هشدار عدم ارسال/ذخیره و درخواست عدم ورود اطلاعات واقعی. مسیر تماس معتبر کنار فرم.
- پیشنهاد امن: کنترل‌های نمایشی بدون form قابل submit و بدون name ارسال‌شونده؛ دکمه بررسی محلی type=button. عدم اتکا صرف به preventDefault؛ Enter و JS خاموش نیز نباید ارسال ایجاد کنند.
- هیچ داده شخصی در Network، URL، Storage یا Analytics؛ بدون پیام ثبت موفق یا وعده تماس. تست Network و Storage با داده مصنوعی.
- زمینه vehicle/sale فقط slug مجاز، رابطه معتبر و حالت ناموجود/منقضی؛ صفحه بدون پارامتر قابل استفاده. noindex و خارج sitemap. فرم واقعی WordPress نیازمند Scope و امنیت مستقل.

## 13. Animation & Interactions

- پیش‌فرض Hero بدون autoplay؛ کنترل دستی و حذف کنترل در حالت تک‌اسلاید. CSS transition سبک، transform/opacity در صورت تناسب؛ prefers-reduced-motion رعایت شود.
- هیچ حرکت ضروری برای دسترسی به محتوا؛ بدون scroll hijacking یا تغییر layout غیرضروری. Swipe مکمل دکمه‌ها نه جایگزین.
- Swiper فقط با توجیه و تأیید؛ GSAP فعلاً رد شده. انتخاب tabs/carousel/gallery در COMPONENTS بر اساس رفتار و دسترس‌پذیری.

## 14. Performance Budget

| معیار | هدف مصوب |
|---|---|
| CSS اولیه gzip | ≤35 KB |
| JS اولیه gzip | ≤50 KB |
| WOFF2 اولیه مجموع | ≤150 KB |
| Hero اولیه | ≤300 KB |
| انتقال اولیه cache سرد | ≤800 KB |
| LCP / INP / CLS | ≤2.5s / ≤200ms / ≤0.1 |
| Lighthouse Performance / Accessibility / Best Practices / SEO | 90+ / 95+ / 95+ / 100 |

- اندازه‌گیری انتقال بدون دوباره‌شماری، viewport و شبکه و دستگاه ثابت؛ حداقل سه اجرای Lighthouse موبایل و گزارش میانه مطابق SEO_REQUIREMENTS. صفحات خودرو، فروش و خبر نیز بررسی شوند.
- CWV صدک 75 میدانی پس از داده کافی؛ TBT معادل INP نیست. فونت محلی font-display مناسب، preload انتخابی، cache assets هش‌دار و compression میزبان. تجاوز بودجه نیازمند اصلاح یا تأیید مستند است.

## 15. Technical SEO

- مرجع SEO_REQUIREMENTS و SITEMAP: Title/Description یکتا، H1، OG، canonical مطلق معتبر در Production، breadcrumb، لینک HTML و JSON-LD واقعی. عدم schema یا قیمت ساختگی.
- مسیر clean با trailing slash و directory/index.html؛ 404 واقعی میزبان. فیلتر canonical به /vehicles/؛ Inquiry noindex و خارج sitemap. صفحات برند/تیپ/فیلتر مستقل ایجاد نشوند.
- Staging محافظت‌شده و noindex؛ robots به‌تنهایی کافی نیست. دامنه، robots و sitemap نهایی پس از تأیید. عدم انتشار placeholder و لینک شکسته.
- خبر و خودرو محتوای اصلی در HTML؛ Discover مطابق سند SEO. کنترل metadata و schema پس از Build و مهاجرت WordPress.

## 16. Frontend Security

- داده ورودی نامطمئن با allowlist و escape مناسب context؛ عدم درج HTML خام یا URL با scheme خطرناک. لینک خارجی target=_blank با rel=noopener در صورت نیاز؛ مقصد معتبر.
- هیچ secret/token یا اطلاعات خصوصی در سورس، public، dist یا Git. وابستگی جدید فقط پس از بررسی امنیت، مجوز، حجم و تأیید. اسکریپت ثالث و tracking بدون مجوز ممنوع.
- HTTPS و سیاست‌های CSP/headers متناسب با هاست در Gate استقرار بررسی شوند؛ CSP فرضی بدون تست اعمال نشود. فرم نمایشی هیچ ارسال واقعی ندارد.

## 17. Browser Compatibility

- Chrome، Edge، Firefox، Safari و iOS Safari/Android Chrome؛ نسخه‌های هدف پیشنهادی حداقل Chrome/Edge 111، Safari 16.4 و Firefox 128 به دلیل مبنای Tailwind v4؛ نسخه‌های واقعی هدف با داده مخاطب و مستندات نسخه نصب‌شده تأیید شوند.
- تست نسخه پایدار جاری و نسخه قبلی در صورت دسترسی، دستگاه واقعی موبایل در کنار DevTools. مرورگر قدیمی بدون بررسی و تأیید به Scope اضافه نشود.
- feature detection و fallback مناسب؛ عدم وابستگی به hover یا touch تنها. خطاهای مرورگر و محدودیت‌های تست ثبت شوند.

## 18. WordPress Compatibility

- HTML و CSS و JS مستقل از CMS؛ partialها قابل تبدیل به template-parts، داده‌ها قابل جایگزینی با Loop/CPT/Taxonomy. تعداد خودرو، طول عنوان و مسیر asset ثابت فرض نشود.
- قرارداد URL، slug، metadata، schema و RTL حفظ شود. در فاز دوم enqueue assets و اسکن کلاس‌های PHP، escaping و یک مالک metadata بررسی شود.
- PHP، ACF، plugin یا WordPress Core در فاز اول ایجاد نشود. نوع Theme و pipeline نهایی در WORDPRESS_ARCHITECTURE تعیین شود.

## 19. Code Quality, Git & Review

- پیشنهاد قالب‌بندی: UTF-8، LF، دو فاصله برای HTML/CSS/JS، نام توصیفی، کامنت برای چرایی نه تکرار کد. انتخاب دقیق Prettier/ESLint پس از بررسی و تأیید؛ نصب نشده‌اند.
- main پایدار، branch کوتاه feature/*، fix/*، docs/*؛ Conventional Commits، lockfile در Git؛ node_modules و dist تولیدی خارج از سورس. تصمیم مهم ADR و تغییر محدود.
- `npm run dev`، `npm run build` و `npm run preview` طبق معماری؛ تست placeholder فعلی Gate معتبر نیست. Build موفق به تنهایی QA نیست.
- Review: Scope، diff، HTML، رفتار بدون JS، RTL، امنیت، SEO، عملکرد و Regression. هیچ فایل نامرتبط بدون مجوز تغییر نکند.

## 20. Definition of Done & Acceptance Criteria

همه موارد Not Run؛ معیار آینده هستند. هر شکست حیاتی P0 مانع انتشار؛ انحراف هدف عملکرد با شواهد و تأیید ثبت شود.

| ID | معیار | شاهد |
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

Definition of Done هر task: معیارهای مرتبط Pass، شواهد و محدودیت‌ها ثبت، Build و review موفق، عدم regression و تغییرات Git قابل بازگشت. تحویل کامل شامل P0 و P1 است. انتشار عمومی Gate جداگانه دامنه/هاست/محتوا و تأیید کارفرما دارد.

## 21. تصمیمات باز و منابع

فایل و مجوز فونت مصوب Vazirmatn، وزن‌های نهایی، تایپ‌اسکیل/radius، ابزار HTML include/MPA، کتابخانه آیکن/اسلایدر، lint/format، نسخه‌های هدف مرورگر، دامنه و هاست و محتوای واقعی هنوز بازند. این سند از Snapshot و مستندات موجود استفاده می‌کند؛ Git جاری، Build و QA واقعی بررسی نشده‌اند. تنها سند حاضر نهایی شده است؛ سورس و سایر مستندات تغییر نکرده‌اند و هیچ پکیجی نصب نشده است.

منابع مرجع اجرا (بررسی زنده نشده‌اند):
- https://tailwindcss.com/docs/theme
- https://tailwindcss.com/docs/detecting-classes-in-source-files
- https://tailwindcss.com/docs/compatibility
- https://developer.mozilla.org/en-US/docs/Web/HTML
- https://www.w3.org/TR/WCAG22/
- https://web.dev/articles/vitals
- https://developers.google.com/search/docs
- https://developer.wordpress.org/themes/

تمام تصمیمات FE-D01 تا FE-D16 در تاریخ 2026-12-29 توسط کاربر تأیید شدند. مرحله بعد: COMPONENTS.md، سپس مشخصات صفحات داخلی و ACCEPTANCE_CRITERIA.md. هیچ مجوز پیاده‌سازی ضمنی صادر نمی‌شود.

## 22. Change History

| نسخه | تاریخ | تغییر |
|---|---|---|
| 0.9 | 2026-12-29 | پیش‌نویس استانداردها برای تأیید |
| 1.0 | 2026-12-29 | ثبت تأیید صریح FE-D01 تا FE-D16؛ حفظ تصمیمات باز و وضعیت Not Run معیارهای پذیرش |
