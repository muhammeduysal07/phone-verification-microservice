# 📱 Telefon Numarası Doğrulama Mikroservisi

Bu proje, **Mikroservis Mimarisi** kullanılarak geliştirilmiş, ölçeklenebilir ve güvenli bir telefon numarası doğrulama sistemidir. Modern web teknolojileri kullanılarak frontend, backend ve veritabanı katmanları **Docker** konteynerleri üzerinde izole edilmiştir.

![Proje Durumu](https://img.shields.io/badge/Durum-Tamamland%C4%B1-success)
![Docker](https://img.shields.io/badge/Docker-Enabled-blue)

## 🚀 Proje Hakkında

Sistem, kullanıcıdan alınan 6 haneli telefon numarasını belirli matematiksel algoritmalara göre doğrular. Geçerli numaralar veritabanına kaydedilirken, geçersiz veya mükerrer (tekrar eden) kayıtlar engellenir.

### 🏗️ Mimari Yapı

Proje 3 ana servisten oluşur:

1.  **Frontend (Nginx):** Kullanıcı dostu arayüz (Glassmorphism tasarımı).
2.  **Backend API (Node.js & Express):** İş mantığı ve matematiksel doğrulama.
3.  **Database (MySQL 8.0):** Verilerin kalıcı olarak saklandığı katman.

## 🛠️ Kullanılan Teknolojiler

- **Backend:** Node.js, Express.js
- **Veritabanı:** MySQL
- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **DevOps:** Docker, Docker Compose
- **UI/UX:** SweetAlert2, Canvas Confetti

## ⚙️ Kurulum ve Çalıştırma

Bu projeyi bilgisayarınızda çalıştırmak için **Docker** kurulu olması yeterlidir.

1.  Projeyi klonlayın:

    ```bash
    git clone [https://github.com/KULLANICI_ADINIZ/phone-verification-microservice.git](https://github.com/KULLANICI_ADINIZ/phone-verification-microservice.git)
    cd phone-verification-microservice
    ```

2.  Sistemi ayağa kaldırın (Tek Komut):

    ```bash
    docker-compose up --build
    ```

3.  Tarayıcıda şu adrese gidin:
    `http://localhost:8080`

## 🧮 Doğrulama Algoritması

Sistem aşağıdaki kuralları kontrol eder:

- Numara 6 haneli olmalıdır.
- Tüm haneler 0 olamaz.
- Tek hanelerin toplamı ($a_1+a_3+a_5$), çift hanelerin toplamına ($a_2+a_4+a_6$) eşit olmalıdır.
- İlk 3 hanenin toplamı, son 3 hanenin toplamına eşit olmalıdır.

## 🔌 API Endpointleri

| Metot  | URL                  | Açıklama                                        |
| :----- | :------------------- | :---------------------------------------------- |
| `POST` | `/api/registration`  | Yeni kullanıcı kaydı ve doğrulama.              |
| `GET`  | `/api/registrations` | Son kayıt olan kullanıcıları listeler.          |
| `GET`  | `/api/phone/count`   | Algoritmaya uygun toplam numara sayısını verir. |

---

_Bu proje Web Teknolojileri dersi kapsamında geliştirilmiştir._
