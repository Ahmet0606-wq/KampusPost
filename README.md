# KampusPost - React Native Projesi (Ödev 4)

Bu proje, React Native kullanılarak geliştirilen **KampusPost** uygulamasının 2. aşamasıdır. Proje kapsamında React Navigation kurulumu yapılmış, kayıt olma mantığı eklenmiş ve uzak sunucudan (API) veri çekilerek listelenmiştir.

## 🚀 Özellikler

* **Navigasyon:** Login, Register ve Home ekranları arasında Stack Navigator ile geçiş.
* **Giriş ve Kayıt:**
    * Özelleştirilmiş Input bileşeni (`CustomInput`).
    * Kayıt ekranında **şifre eşleşme kontrolü**.
* **API Entegrasyonu:** `fetch` ve `useEffect` kullanılarak JSONPlaceholder API'sinden veri çekme.
* **Listeleme:** Çekilen verilerin `FlatList` ile performanslı bir şekilde listelenmesi.

---

## 📂 Klasör Yapısı

Projenin güncel dosya yapısı aşağıdaki gibidir:

KampusPost/
│
├── App.tsx              # Navigasyon yapısı (Stack Navigator)
│
└── components/
    ├── LoginScreen.tsx    # Giriş Ekranı
    ├── RegisterScreen.tsx # Kayıt Ekranı (Şifre Kontrolü)
    ├── HomeScreen.tsx     # Ana Ekran (API & FlatList)
    └── CustomInput.tsx    # Ortak Input Bileşeni

*(Klasör yapısının ekran görüntüsü burada)*
![Klasör Yapısı](image.png)

---

## 📱 Uygulama Ekran Görüntüleri

### 1. Giriş Ekranı (LoginScreen)
Kullanıcının karşılandığı ilk ekran. "Kayıt Ol" butonu ile kayıt sayfasına yönlendirme yapılır.

![Login Ekranı](image-1.png) ![Kayıt Olma Ekranı](image-4.png) ![Giriş Yapma Ekranı](image-7.png)
 
### 2. Kayıt Ekranı ve Şifre Kontrolü (RegisterScreen)
Kullanıcı şifreleri farklı girdiğinde **Alert** uyarısı gösterilir.

![Kayıt Hata Alert](image-2.png) ![Kayıt Başarıyla Tamamlandı.](image-3.png)

### 3. Ana Ekran ve Veri Akışı (HomeScreen)
API'den çekilen post verileri (`title` ve `body`) liste halinde gösterilir.

![Home Listesi](image-5.png)

---

## 💻 Konsol Çıktıları (Logs)

Uygulamanın arka planda çalıştığını gösteren loglar (Giriş bilgisi, API'den gelen veri sayısı vb.):

![Konsol Logları](image-6.png)

---

