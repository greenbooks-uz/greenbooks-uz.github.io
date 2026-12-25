// GreenBooks sayti: bot sahifalari oddiy brauzerda ishlashi uchun Telegram o'rnini bosuvchi qatlam.
// ULANGAN=false: kirish talab qilmaydigan namuna rejimi. true: sayt sessiyasi «sayt» ko'prigi orqali serverga ulanadi.
(function(){
var ULANGAN=!!window.GB_ULANGAN,SB='https://zupzvekirthvknydjjga.supabase.co/functions/v1/';
var get=function(k){try{return localStorage.getItem(k)}catch(e){return null}},put=function(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
var key=ULANGAN?get('gb_key'):null,kim=null;try{kim=JSON.parse(get('gb_kim')||'null')}catch(e){}
var in_=!!(key&&kim&&kim.id),raw=window.fetch.bind(window);
var open_=function(u){if(/^https?:\/\//.test(String(u)))window.open(u,'_blank','noopener')};
window.Telegram={WebApp:{initData:in_?'sayt':'',initDataUnsafe:in_?{user:{id:kim.id,first_name:kim.name,language_code:kim.lang}}:{},version:'8.0',platform:'web',
 colorScheme:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light',ready:function(){},expand:function(){},close:function(){location.href='../'},onEvent:function(){},offEvent:function(){},
 showConfirm:function(m,f){f&&f(confirm(m))},showAlert:function(m,f){alert(m);f&&f()},openLink:open_,openTelegramLink:open_,
 openInvoice:function(u,f){open_(u);f&&setTimeout(f,3000)},downloadFile:function(o){open_(o&&o.url)},
 disableVerticalSwipes:function(){},enableClosingConfirmation:function(){},disableClosingConfirmation:function(){},setHeaderColor:function(){},setBackgroundColor:function(){},setBottomBarColor:function(){},
 HapticFeedback:{impactOccurred:function(){},notificationOccurred:function(){},selectionChanged:function(){}},
 BackButton:{show:function(){},hide:function(){},onClick:function(){},offClick:function(){}}}};
if(!in_)return;
window.fetch=function(u,o){var s=typeof u==='string'?u:'';
 if(s.indexOf(SB)!==0||!/\/api\//.test(s)||!o||o.method!=='POST')return raw(u,o);
 var b={};try{b=JSON.parse(o.body)}catch(e){}delete b.initData;b.key=key;
 return raw(SB+'sayt/'+s.slice(SB.length),Object.assign({},o,{body:JSON.stringify(b)})).then(function(r){if(r.status===401){put('gb_key',null);put('gb_kim',null);location.href='../?kirish=1'}return r})};
})();
