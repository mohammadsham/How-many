// ===== این دو مقدار را تغییر بدهید =====
const REEL_URL = "https://www.instagram.com/reel/DgVFG_eRw1H/?gwpx=NjAxZ2FuN3k0Nzh5";   // لینک ریلز
const GC_CODE  = "alimylinks";                                // کد GoatCounter (مثلاً اگر آدرس شما mypage.goatcounter.com است: mypage)
// ========================================

const id = new URLSearchParams(location.search).get("id") || "unknown";

function goToReel() {
  location.replace(REEL_URL);
}

// اگر ثبت کلیک بیش از ۱.۵ ثانیه طول کشید، کاربر معطل نشود
const timer = setTimeout(goToReel, 1500);

const params = new URLSearchParams({
  p: "/click/" + id,        // هر شناسه یک «صفحه» جدا در آمار می‌شود
  t: "click " + id
});

fetch("https://" + GC_CODE + ".goatcounter.com/count?" + params.toString(), {
  mode: "no-cors",
  keepalive: true
})
  .catch(() => {})
  .finally(() => {
    clearTimeout(timer);
    goToReel();
  });
