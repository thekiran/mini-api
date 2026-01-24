# mini-api

Basit bir Express + TypeScript API projesi. Geliştirme için `tsx`, derleme için `tsc` kullanır.

## Gereksinimler
- Node.js (LTS önerilir)
- npm

## Kurulum
```bash
cd 1.api
npm install
```

## Çalıştırma
Geliştirme:
```bash
npm run dev
```

Üretim (derle + çalıştır):
```bash
npm run build
npm run start
```

Varsayılan port `3000`'dir. Farklı bir port için `PORT` değişkenini ayarlayın:
```bash
PORT=4000 npm run dev
```

## Uç Noktalar
Tüm uç noktalar `JSON` döner.

- `GET /health`
  - Örnek: `http://localhost:3000/health`
  - Dönüş: `message`, `success`, `data`

- `GET /users`
  - Örnek: `http://localhost:3000/users`
  - Not: İstek parametresi olmadan `id` alanı boş dönebilir.

- `GET /users/:id`
  - Örnek: `http://localhost:3000/users/123`
  - Dönüş: `data.id` alanı path parametresine göre dolar.

## Proje Yapısı
```
mini-api/
  1.api/
    src/
      controllers/
      repositories/
      router/
      services/
      main.ts
```

## Script'ler
- `npm run dev`: TS kaynaklarından geliştirme sunucusu
- `npm run build`: `dist/` için TypeScript derleme
- `npm run start`: Derlenmiş çıktıyı çalıştırır
