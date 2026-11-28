importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");


self.addEventListener('push', function() {
  if (self.registration && self.registration.setAppBadge) {
    self.registration.setAppBadge(1);
  }
});
