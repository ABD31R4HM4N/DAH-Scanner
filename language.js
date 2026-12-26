const labels = {
 en:['Shift check-in','Scan operator badge','Allow camera access to begin.','Start camera','Demo • No records will be saved','Scan machine QR','Badge read. Center the machine sticker in the camera view.','Scan the operator badge first.','Point the camera at the machine sticker.','Submitting check-in…','Demo scan complete','Wait for confirmation.','Both codes were read. No data was sent.','Center the badge in the camera view.','Open in Chrome or Safari, allow camera access and try again.'],
 ar:['تسجيل الوردية','امسح رمز بطاقة المشغّل','اسمح باستخدام الكاميرا للبدء.','تشغيل الكاميرا','تجربة • لن تُحفظ أي سجلات','امسح رمز المعدة','تمت قراءة البطاقة. ضع ملصق المعدة في وسط الصورة.','امسح بطاقة المشغّل أولاً.','وجّه الكاميرا نحو ملصق المعدة.','جارٍ التسجيل…','اكتمل المسح التجريبي','انتظر تأكيد التسجيل.','تمت قراءة الرمزين دون إرسال أي بيانات.','ضع البطاقة في وسط الصورة.','افتح الصفحة في كروم أو سفاري واسمح باستخدام الكاميرا ثم أعد المحاولة.'],
 hi:['शिफ्ट पंजीकरण','ऑपरेटर का कार्ड स्कैन करें','कैमरा इस्तेमाल करने की अनुमति दें।','कैमरा खोलें','डेमो • कोई रिकॉर्ड सेव नहीं होगा','मशीन का QR स्कैन करें','कार्ड पढ़ लिया गया। मशीन का स्टिकर कैमरे के बीच में रखें।','पहले ऑपरेटर का कार्ड स्कैन करें।','कैमरा मशीन के स्टिकर की ओर करें।','पंजीकरण भेज रहे हैं…','डेमो पूरा हुआ','पुष्टि का इंतज़ार करें।','दोनों कोड पढ़ लिए गए। कोई डेटा नहीं भेजा गया।','कार्ड कैमरे के बीच में रखें।','Chrome या Safari में खोलें और कैमरे की अनुमति देकर फिर कोशिश करें।'],
 ne:['सिफ्ट दर्ता','अपरेटरको कार्ड स्क्यान गर्नुहोस्','क्यामेरा चलाउन अनुमति दिनुहोस्।','क्यामेरा खोल्नुहोस्','परीक्षण • विवरण सुरक्षित हुँदैन','मेसिनको QR स्क्यान गर्नुहोस्','कार्ड पढियो। मेसिनको स्टिकर क्यामेराको बीचमा राख्नुहोस्।','पहिले अपरेटरको कार्ड स्क्यान गर्नुहोस्।','क्यामेरा मेसिनको स्टिकरतिर फर्काउनुहोस्।','दर्ता पठाउँदै…','परीक्षण पूरा भयो','पुष्टिका लागि पर्खनुहोस्।','दुवै कोड पढियो। कुनै विवरण पठाइएन।','कार्ड क्यामेराको बीचमा राख्नुहोस्।','Chrome वा Safari मा खोलेर क्यामेरा चलाउन अनुमति दिनुहोस् र फेरि प्रयास गर्नुहोस्।']
};
const picker=document.querySelector('select');
function render(){
 const lang=picker.value;
 document.documentElement.lang=lang;
 document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-label]').forEach(el=>el.textContent=labels[lang][el.dataset.label]);
}
function show(el,id){el.dataset.label=id;el.textContent=labels[picker.value][id]}
const preferred=navigator.language.split('-')[0];
picker.value=Object.hasOwn(labels,preferred)?preferred:'en';
picker.onchange=render;
render();
