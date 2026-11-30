# دورة Lab 6 — DOM and Events باستخدام مشروع Shifaa

هذا الدليل يبدأ من الصفر. لا تحتاج أن تكون خبيراً في JavaScript. الهدف أن تفهم لماذا كتبنا كل ملف، وكيف تتحول البيانات الموجودة في JavaScript إلى محتوى ظاهر في HTML، ثم كيف نجعل الصفحة تستجيب للمستخدم.

المشروع فيه صفحتان:

1. **Doctor → Patients:** قائمة المرضى.
2. **Patient → My Health File:** الملف الصحي للمريض.

> ملاحظة مهمة: Lab 6 مقسّم إلى أسبوعين. ملفات `app.js` هي تطبيق Week 7 ولا تحتوي على Events أو `createElement()`. ملفات `interactions.js` هي إضافة Week 8 التي تشغّل التفاعلات وتبني القوائم ديناميكياً.

---

## 0. ما دور HTML وCSS وJavaScript؟

تخيل صفحة Shifaa مثل غرفة:

- **HTML** هو هيكل الغرفة: أين يوجد العنوان؟ أين توجد قائمة المرضى؟ أين يوجد الزر؟
- **CSS** هو شكل الغرفة: الألوان، الخطوط، المسافات، حجم البطاقات، وترتيب العناصر.
- **JavaScript** هو السلوك: يجلب أسماء المرضى، يملأ الجدول، يبحث، يفلتر، يفتح نافذة، ويضيف مريضاً.

مثال صغير:

```html
<h1 id="pageTitle"></h1>
```

```css
h1 {
  color: #111827;
  font-size: 26px;
}
```

```js
const title = document.querySelector("#pageTitle");
title.textContent = "Patients";
```

الـ HTML أنشأ مكان العنوان، والـ CSS نسّقه، والـ JavaScript وضع النص داخله.

## 1. افهم Object وArray قبل DOM

### Object

الـ Object يجمع معلومات تخص شيئاً واحداً. مثال مريض واحد:

```js
const patient = {
  id: "SH-00124",
  name: "Ahmed Benali",
  initials: "AB"
};
```

- `id` اسم خاصية.
- `"SH-00124"` قيمة الخاصية.
- `name` خاصية أخرى.
- `patient.name` تعطيك `Ahmed Benali`.

### Array

الـ Array تخزن عدة عناصر بالترتيب:

```js
const patients = [
  { id: "SH-00124", name: "Ahmed Benali" },
  { id: "SH-00125", name: "Lina Haddad" },
  { id: "SH-00126", name: "Yacine Karim" }
];
```

- `patients[0]` هو أول مريض.
- `patients[1]` هو ثاني مريض.
- `patients.length` يساوي `3`.
- `patients[0].name` يساوي `Ahmed Benali`.

تذكّر: أول Index هو `0` وليس `1`.

## 2. Task 2 — ضع بيانات الموقع في ملف واحد

افتح الملف:

`assets/js/data/data.js`

ستجد كائناً واحداً اسمه `siteData`:

```js
"use strict";

const siteData = {
  accounts: [ /* demo accounts */ ],
  patients: [ /* patient records */ ],
  patientProfile: { /* current patient */ },
  healthInformation: [ /* medical information */ ],
  documents: [ /* documents */ ],
  followUpTasks: [],
  timelineEvents: [ /* timeline records */ ]
};
```

لماذا وضعنا كل البيانات هنا؟

لأننا لا نريد أن نكتب اسم Ahmed يدوياً في عدة أماكن في HTML. نكتب البيانات مرة واحدة، ثم نستخدمها في أماكن الصفحة المختلفة.

### معنى كل Key

| Key | النوع | ماذا يحتوي؟ |
|---|---|---|
| `accounts` | Array of Objects | الحسابات التجريبية الثلاثة. |
| `patients` | Array of Objects | المرضى الخمسة في صفحة الطبيب. |
| `patientProfile` | Object | هوية المريض الظاهرة أعلى الملف الصحي. |
| `healthInformation` | Array of Objects | فصيلة الدم والحساسية والأدوية والملاحظات. |
| `documents` | Array of Objects | أسماء الوثائق وحالتها ونوعها. |
| `followUpTasks` | Array | مهام المتابعة. العينة الحالية فارغة لأن التصميم يعرض Empty State. |
| `timelineEvents` | Array of Objects | الاستشارات والإحالات والمواعيد في Timeline. |

كل عنصر في القائمة له `id`. والأفضل أن تكون كل عناصر نفس القائمة لها نفس أسماء الخصائص حتى نستطيع التعامل معها بنفس الطريقة.

### كيف تصل إلى البيانات؟

جرّب:

```js
siteData.patients
siteData.patients[0]
siteData.patients[0].name
siteData.documents.length
```

المتوقع:

- `siteData.patients` يعرض قائمة المرضى.
- `siteData.patients[0]` يعرض أول Object.
- `siteData.patients[0].name` يعرض اسم أول مريض.
- `siteData.documents.length` يعرض عدد الوثائق.

## 3. ما هو DOM؟

DOM اختصار لـ Document Object Model. عندما يفتح المتصفح HTML، يحوّله إلى شجرة عناصر. JavaScript تستطيع أن تختار هذه العناصر وتقرأها أو تغيرها.

مثلاً:

```html
<p id="welcome">Hello</p>
```

```js
const paragraph = document.querySelector("#welcome");
paragraph.textContent = "Welcome to Shifaa";
```

`document` يمثل صفحة HTML الحالية.

## 4. Task 3 — اختيار العناصر

### `querySelector()`

يختار أول عنصر يطابق المحدد:

```js
const title = document.querySelector("h1");
const patientName = document.querySelector("#patientName");
const firstCard = document.querySelector(".patient-card");
```

كيف نعرف المحدد؟

- `"h1"` اختيار حسب اسم العنصر.
- `"#patientName"` اختيار حسب ID.
- `".patient-card"` اختيار حسب Class.

### `querySelectorAll()`

يختار كل العناصر المطابقة ويعيد مجموعة عناصر:

```js
const allPatientNames = document.querySelectorAll(".patient-name");
```

لماذا نستخدمه؟ لأن عندنا عدة مرضى، وليس اسماً واحداً.

## 5. تعبئة النصوص باستخدام `textContent`

في صفحة المريض، افتح:

`pages/patient/patient-my-health-file/js/app.js`

ستجد:

```js
const patientProfile = siteData.patientProfile;

document.querySelector("#patientInitials").textContent = patientProfile.initials;
document.querySelector("#patientName").textContent = patientProfile.name;
document.querySelector("#patientId").textContent = patientProfile.id;
```

شرح كل خطوة:

1. نأخذ بيانات المريض من `siteData`.
2. نختار العنصر الذي يحمل `id="patientInitials"`.
3. نضع الأحرف الأولى داخل العنصر.
4. نكرر الفكرة للاسم ورقم المريض.

مثال من صفحة الطبيب:

`pages/doctor/doctor-patients/js/app.js`

```js
const patientRows = document.querySelectorAll("[data-patient-index]");

siteData.patients.forEach(function (patient, index) {
  const row = patientRows[index];

  if (row) {
    row.querySelector("[data-patient-name]").textContent = patient.name;
    row.querySelector("[data-patient-id]").textContent = patient.id;
  }
});
```

ما الذي يحدث؟

- نختار كل صفوف المرضى من HTML.
- `forEach` تمر على كل مريض في `siteData.patients`.
- `patient` هو Object المريض الحالي.
- `index` هو رقم المريض داخل Array.
- `patientRows[index]` هو صف HTML المقابل له.
- `row.querySelector(...)` يبحث داخل ذلك الصف فقط، حتى لا نكتب اسم المريض في صف خاطئ.

**مهم:** `textContent` يضع نصاً عادياً. استخدمناه بدلاً من `innerHTML` لأننا نريد عرض نص البيانات لا تحويلها إلى HTML.

## 6. تغيير Attributes باستخدام `dataset`

في HTML يمكننا كتابة:

```html
<div class="directory-row" data-patient-index="0"></div>
```

JavaScript تستطيع تعديل `data-*` باستخدام `dataset`:

```js
row.dataset.id = patient.id;
row.dataset.name = patient.name.toLowerCase();
row.dataset.filter = patient.referralStatus;
```

ماذا أصبح في HTML؟ سيصبح للصف مثلاً `data-id="SH-00124"`.

لماذا هذا مفيد؟ لأننا نستطيع لاحقاً معرفة أي صف يخص أي مريض من خلال رقمه.

## 7. تغيير CSS Classes باستخدام `classList`

HTML:

```html
<span class="patient-avatar"></span>
```

JavaScript:

```js
avatar.classList.add("avatar-blue");
avatar.classList.remove("avatar-blue");
avatar.classList.toggle("active");
```

- `add` تضيف Class.
- `remove` تحذف Class.
- `toggle` تضيف Class إذا لم يكن موجوداً وتحذفه إذا كان موجوداً.

CSS هو الذي يحدد شكل كل Class. في Shifaa استخدمنا `avatar-blue` و`avatar-pale`، وكذلك `available` و`unavailable` للوثائق.

## 8. المرور على البيانات والحساب منها

### `forEach`

تستخدم عندما نريد تنفيذ أمر لكل عنصر:

```js
siteData.documents.forEach(function (record) {
  console.log(record.name);
});
```

### `filter`

تختار العناصر التي تحقق شرطاً:

```js
const availableDocuments = siteData.documents.filter(function (record) {
  return record.status === "available";
});
```

### `length`

تعطينا عدد العناصر:

```js
const availableCount = availableDocuments.length;
```

في صفحة Shifaa نحسب عدد الوثائق المتاحة، وعدد المرضى الذين لديهم إحالة نشطة، كما نعرض عدد المرضى الظاهرين.

## 9. تجهيز البحث عن الحساب — `auth.js`

افتح:

`assets/js/shared/auth.js`

```js
function findAccount(username, password) {
  return siteData.accounts.find(function (account) {
    return account.username === username &&
           account.password === password;
  });
}
```

شرح `find`:

- تبحث في Array عن أول عنصر يحقق الشرط.
- إذا وجدته، تعيد الـ Object.
- إذا لم تجده، تعيد `undefined`.

الشرط هنا يطلب أن يكون اسم المستخدم وكلمة المرور صحيحين معاً.

جرّب في Console:

```js
findAccount("samir", "doctor123")
findAccount("samir", "wrong")
simulateLogin("samir", "doctor123")
simulateLogin("samir", "wrong")
```

الأولى ترجع حساب الطبيب التجريبي، والثانية ترجع `undefined`. أما `simulateLogin` فترجع نتيجة بسيطة فيها `success` و`role` لتجربة تسجيل الدخول في Week 8، لكنها لا تنشئ جلسة حقيقية ولا تتصل بخادم.

## 10. ترتيب تحميل الملفات — لماذا `data.js` أولاً؟

داخل HTML وضعنا:

```html
<script src="../js/data.js" defer></script>
<script src="../js/auth.js" defer></script>
<script src="js/app.js" defer></script>
<script src="js/interactions.js" defer></script>
```

كل الملفات تستخدم البيانات التي قبلها:

1. `data.js` ينشئ `siteData`.
2. `auth.js` يستخدم `siteData.accounts`.
3. `app.js` يستخدم البيانات لملء HTML.
4. `interactions.js` يضيف الأحداث والقوائم الديناميكية بعد أن أصبحت البيانات والعناصر جاهزة.

`defer` يعني أن المتصفح ينزّل ملفات JavaScript ويؤجل تنفيذها إلى ما بعد قراءة HTML، مع الحفاظ على ترتيب السكربتات.

للتجربة العملية استخدم صفحات Shifaa المدمجة:

- `pages/doctor/doctor-patients/index.html`
- `pages/patient/patient-my-health-file/index.html`

تستخدم الصفحتان بيانات ومصادقة مشتركة، ثم تحمّلان `app.js` و`interactions.js` الخاصين بدور كل مستخدم. كانت صفحات Week 7 السابقة نسخاً مكررة؛ دُمج سلوك DOM المفيد في هاتين الصفحتين وأزيلت النسخ المنفصلة.

## 11. Week 8 — ما هو Event؟

الـ Event هو حدث يحدث في الصفحة بسبب المستخدم أو المتصفح، مثل الضغط على زر أو الكتابة في مربع البحث.

مثال:

```js
const button = document.querySelector("#myButton");

button.addEventListener("click", function () {
  console.log("The button was clicked");
});
```

- `addEventListener` تربط وظيفة بحدث.
- `click` هو نوع الحدث.
- الوظيفة داخلها تنفذ عند الضغط.

في مشروع Shifaa استعملنا Events لأزرار الإضافة، والبحث، والفلترة، وتبديل التبويبات، وفتح نوافذ الوثائق.

### أهم الأحداث في المشروع

| Event | متى يحدث؟ | مثال في Shifaa |
|---|---|---|
| `click` | عند الضغط | فتح تبويب أو نافذة تفاصيل. |
| `input` | أثناء الكتابة | البحث عن مريض. |
| `change` | عند تغيير اختيار | فلترة أو ترتيب المرضى. |
| `submit` | عند إرسال Form | إضافة مريض جديد. |
| `keydown` | عند الضغط على لوحة المفاتيح | التنقل بين تبويبات الملف الصحي بالأسهم. |

## 12. Week 8 — `createElement()`

في Week 7 كانت أماكن الصفوف موجودة مسبقاً داخل HTML. في Week 8 نتعلم إنشاء عنصر جديد من JavaScript:

```js
const newParagraph = document.createElement("p");
newParagraph.textContent = "New text";
document.querySelector("main").appendChild(newParagraph);
```

- `createElement("p")` ينشئ عنصر Paragraph.
- `textContent` يضع النص.
- `appendChild` يضيف العنصر داخل عنصر آخر.

في Shifaa أنشأنا صفوف المرضى بهذه الطريقة في:

`pages/doctor/pages/doctor/doctor-patients/js/interactions.js`

كما أنشأنا صفوف الوثائق وأحداث الـ Timeline في:

`pages/patient/pages/patient/patient-my-health-file/js/interactions.js`

الدالتان `replaceChildren()` و`appendChild()` تسمحان بإعادة بناء القائمة حسب البيانات الحالية.

## 13. تطبيق مفاهيم Week 8 على صفحة Doctor → Patients

افتح:

`pages/doctor/doctor-patients/js/interactions.js`

### البحث

نستمع إلى `input`:

```js
searchInput.addEventListener("input", function () {
  currentPage = 1;
  renderDirectory();
});
```

كل مرة تتغير فيها الكتابة نعيد حساب النتائج ثم نعرضها.

### الفلترة

نستخدم `filter()`:

```js
const results = siteData.patients.filter(function (patient) {
  return patient.referralStatus === "active";
});
```

### الترتيب

نستخدم `sort()` لتغيير ترتيب النتائج. توجد خيارات النشاط الحديث، الأقدم، والاسم.

### إضافة مريض

عند إرسال النموذج:

1. نقرأ الاسم ورقم SHIFAA.
2. نتحقق من الحقول المطلوبة.
3. نمنع تكرار رقم المريض.
4. ننشئ Object جديداً بنفس خصائص سجل المريض.
5. نضيفه إلى `siteData.patients`.
6. ننشئ صف HTML له باستخدام `createElement()`.
7. نعيد عرض القائمة.

هذه إضافة تجريبية في الذاكرة فقط؛ عند تحديث الصفحة ترجع البيانات الأصلية.

## 14. تطبيق Week 8 على صفحة Patient → My Health File

افتح:

`pages/patient/patient-my-health-file/js/interactions.js`

### التبويبات Tabs

كل زر لديه `data-tab`، وكل قسم لديه ID مثل `tab-medical`. عند الضغط:

- نضيف Class `active` للزر المختار.
- نحدّث `aria-selected`.
- نخفي الأقسام الأخرى باستخدام `hidden`.
- نظهر القسم الذي يطابق اسم التبويب.

### الوثائق

كل وثيقة لديها `status`.

- `available`: نفتح نافذة تفاصيل عينة الوثيقة.
- `not-uploaded`: نظهر رسالة أن الوثيقة غير مرفوعة.

لا يوجد PDF حقيقي داخل المشروع؛ النافذة توضح بيانات العينة فقط.

### المعلومات الطبية

زر View medications يفتح نافذة تعرض قيمة `healthRecord.medications`، وزر View medical notes يعرض `healthRecord.medicalNotes`.

### Timeline

ننشئ كل حدث من `siteData.timelineEvents` ونضع Class `current` على الحدث الذي حالته `current`.

## 15. اختبر بنفسك

افتح كل صفحة، ثم افتح Developer Tools → Console.

جرّب:

```js
siteData
siteData.accounts.length
siteData.patients.length
siteData.documents
siteData.timelineEvents
findAccount("samir", "doctor123")
findAccount("samir", "wrong")
```

ثم جرّب في صفحة الطبيب:

1. اكتب `Ahmed` في مربع البحث.
2. اختر Active referrals.
3. غيّر Sort إلى Patient name.
4. افتح View profile.
5. أضف مريضاً جديداً برقم مختلف مثل `SH-00999`.
6. جرّب كتابة رقم موجود مسبقاً؛ يجب أن يمنعك النموذج.

وجرّب في صفحة المريض:

1. افتح Medical info.
2. افتح Timeline.
3. افتح Documents.
4. اضغط View document لوثيقة متاحة.
5. اضغط الوثيقة غير المرفوعة؛ يجب أن تظهر رسالة.
6. افتح Follow-up ثم ارجع إلى Overview.

## 16. أخطاء شائعة

| الخطأ | السبب والحل |
|---|---|
| `siteData is not defined` | لم يتم تحميل `data.js` قبل الملف الذي يستخدمه. راجع ترتيب `<script>`. |
| `Cannot read properties of null` | المحدد لم يجد العنصر. تأكد من أن ID أو Class موجود في HTML. |
| لا يظهر النص | تأكد أنك كتبت `textContent` على العنصر الصحيح وأن قيمة Object موجودة. |
| تظهر بيانات مريض داخل صف آخر | استخدم `row.querySelector()` للبحث داخل الصف الحالي، وليس `document.querySelector()` لكل الصفحة. |
| الفلتر لا يعمل | تأكد أن قيمة `select` تطابق القيم الموجودة في `referralStatus`. |
| الزر لا يستجيب | تأكد من تحميل `interactions.js` ومن أن اسم الـ ID أو `data-*` يطابق المحدد في JavaScript. |

## 17. ماذا تقول للأستاذ؟

يمكنك شرح المشروع بهذا الترتيب:

1. أنشأت object واحداً اسمه `siteData` يحتوي كل بيانات الصفحتين.
2. حمّلت `data.js` قبل ملفات الصفحات.
3. في Week 7 استخدمت DOM لاختيار عناصر HTML وتعبئة النصوص والـ attributes والـ classes، دون Events أو `createElement()` في `app.js`.
4. أضفت `findAccount()` للبحث عن حساب مطابق.
5. في Week 8 استخدمت `createElement()` لبناء قوائم المرضى والوثائق والـ Timeline.
6. استخدمت Events للبحث والفلترة والفرز وتبديل التبويبات والنماذج.

**لا تحفظ الشرح فقط. افتح كل ملف وجرب تغيير قيمة في `data.js` ثم شاهد أين تظهر في الصفحة.** هذه أفضل طريقة لتفهم علاقة البيانات بالـ DOM.

---

## حدود المشروع

هذه واجهة Front-end للتعلم والعرض فقط. لا توجد قاعدة بيانات أو API أو مصادقة حقيقية. البيانات تجريبية، وكلمة المرور موجودة في JavaScript من أجل تمرين Lab 6 فقط؛ لا تستخدم هذه الطريقة مع كلمات مرور حقيقية.
