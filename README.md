# Automation Testing Demoblaze

Project ini dibuat untuk memenuhi tugas Automation Testing menggunakan Cypress.

Pada project ini saya melakukan pengujian pada aplikasi Demoblaze, mulai dari pengujian fungsi-fungsi dasar sampai pengujian alur pengguna secara end-to-end.


## Aplikasi yang Digunakan

Aplikasi yang saya gunakan untuk pengujian adalah:

Demoblaze ---> https://www.demoblaze.com/



## Tools yang Digunakan

Beberapa tools yang saya gunakan dalam project ini:

- Cypress
- Mochawesome
- Mochawesome Merge
- Mochawesome Report Generator
- Node.js
- Chrome


## Test Case

Pengujian yang saya buat terdiri dari 2 bagian, yaitu System Testing dan End-to-End Testing.


### System Testing

Ada 5 test case untuk System Testing:

1. ST-01 - Verify Homepage Display
2. ST-02 - Verify Product Category Filtering
3. ST-03 - Verify Product Detail
4. ST-04 - Verify Add Product to Cart
5. ST-05 - Verify Remove Product from Cart


### End-to-End Testing

Ada 4 test case untuk End-to-End Testing:

1. E2E-01 - Register and Login Successfully
2. E2E-02 - Login, Browse Product and Add to Cart
3. E2E-03 - Login, Add Product, Checkout and Purchase
4. E2E-04 - Add Multiple Products and Purchase


## Cara Menjalankan Test

Sebelum menjalankan test, pastikan Node.js dan dependency project sudah terinstall.

Install dependency dengan perintah:

```bash
npm install


Untuk menjalankan semua test menggunakan Cypress:

    npx cypress run

Atau bisa juga menggunakan:

    npm test


Membuat Test Report

Untuk membuat report menggunakan Mochawesome, saya menggunakan perintah:

    npm run test:report


Atau jika test sudah dijalankan sebelumnya, report dapat dibuat dengan:

    npm run report:merge

    npm run report:generate

Hasil report dapat ditemukan di:

    ort/report.html


Hasil Pengujian

Pada pengujian yang saya lakukan terdapat 9 test case.

Hasil pengujian:

    5 test case berhasil
    4 test case gagal

Untuk System Testing, semua 5 test case berhasil dijalankan.

Sedangkan pada End-to-End Testing, terdapat masalah pada proses login. Saat melakukan pengujian, proses registration dapat memberikan pesan berhasil, tetapi akun tersebut tidak dapat digunakan untuk login dengan normal.

Karena proses login merupakan bagian awal dari beberapa alur End-to-End, maka test case yang membutuhkan login tidak dapat dilanjutkan sampai proses berikutnya.

Hasil ini merupakan hasil pengujian yang saya dapatkan saat menjalankan Automation Testing pada aplikasi Demoblaze.


Kesimpulan

Dari pengujian yang saya lakukan, fungsi dasar seperti melihat halaman utama, memilih kategori, melihat detail produk, menambahkan produk ke cart, dan menghapus produk dari cart dapat berjalan dengan baik.

Namun, saya menemukan masalah pada proses authentication/login yang menyebabkan beberapa alur End-to-End tidak dapat dilanjutkan.

Hasil lengkap dari pengujian dapat dilihat pada file report Mochawesome yang terdapat di folder mochawesome-report.