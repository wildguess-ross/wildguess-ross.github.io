// Link dei profili di Ross: si cambiano solo qui.
window.WG = {
  youtube: "https://www.youtube.com/@WildGuess-Ross",
  instagram: "https://www.instagram.com/wild_guess_ross/",
  tiktok: "https://www.tiktok.com/@wild_guess_role",
  tiktokId: "7352199855768683552" // numero del profilo TikTok, serve per aprire l'app su iPhone
};

// Link dei profili che aprono direttamente le app, in base al telefono.
window.WG.profili = function () {
  var ua = navigator.userAgent;
  var android = /android/i.test(ua);
  var apple = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var utenteIg = new URL(WG.instagram).pathname.split("/").filter(Boolean)[0];
  function intent(percorso, pacchetto, web) {
    return "intent://" + percorso + "#Intent;scheme=https;package=" + pacchetto + ";S.browser_fallback_url=" + encodeURIComponent(web) + ";end";
  }
  var p = { youtube: WG.apriApp(WG.youtube), instagram: WG.instagram, tiktok: WG.tiktok };
  if (android) {
    p.instagram = intent("instagram.com/_u/" + utenteIg + "/", "com.instagram.android", WG.instagram);
    p.tiktok = intent(WG.tiktok.replace("https://", ""), "com.zhiliaoapp.musically", WG.tiktok);
  } else if (apple) {
    p.instagram = "instagram://user?username=" + utenteIg;
    p.tiktok = "snssdk1233://user/profile/" + WG.tiktokId;
  }
  return p;
};

// Trasforma un link di YouTube nel link che apre l'app, in base al telefono.
window.WG.apriApp = function (indirizzo) {
  var senzaProtocollo = indirizzo.replace(/^https?:\/\//, "");
  var ua = navigator.userAgent;
  if (/android/i.test(ua)) {
    return "intent://" + senzaProtocollo + "#Intent;scheme=https;package=com.google.android.youtube;S.browser_fallback_url=" + encodeURIComponent(indirizzo) + ";end";
  }
  if (/iphone|ipad|ipod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) {
    return "youtube://" + senzaProtocollo;
  }
  return indirizzo;
};
