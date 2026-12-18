/* إعداد Firebase المشترك لصفحات الموقع الداخلية (نفس مشروع ajlan-977c4) */
export const firebaseConfig = {
  apiKey: "AIzaSyB_gssq6MH1DZtNpuN_ABE9GYVuk3Zq1Ec",
  authDomain: "ajlan-977c4.firebaseapp.com",
  projectId: "ajlan-977c4",
  storageBucket: "ajlan-977c4.firebasestorage.app",
  messagingSenderId: "530258811825",
  appId: "1:530258811825:web:57f3ae82423491c08a7b90",
  measurementId: "G-2EX2YC8GCG"
};

let _cached = null;

/* يفتح اتصال Firestore عند الطلب؛ يعيد null إذا تعذّر الاتصال (بدون إنترنت أو حجب) */
export async function openDb() {
  if (_cached) return _cached;
  try {
    const [appMod, fs] = await Promise.all([
      import('https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js')
    ]);
    const app = (appMod.getApps && appMod.getApps().length) ? appMod.getApp() : appMod.initializeApp(firebaseConfig);
    _cached = { db: fs.getFirestore(app), fs: fs };
    return _cached;
  } catch (e) {
    return null;
  }
}
