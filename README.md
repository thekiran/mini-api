# mini-api

Basit bir Express + TypeScript API örneği. Geliştirmede `tsx`, derlemede `tsc` kullanır.

## Dizinler
- `1.api` — Çalışan API projesi
- `2.api` — Şu an boş (ileride kullanılabilir)

## Gereksinimler
- Node.js (LTS önerilir)
- npm

## Kurulum
```bash
cd 1.api
npm install
```

## Geliştirme
```bash
npm run dev
```

Varsayılan port `3000`'dir. Farklı bir port için:
```bash
PORT=4000 npm run dev
```

PowerShell:
```powershell
$env:PORT=4000; npm run dev
```

## Üretim
```bash
npm run build
npm run start
```

## Uç Noktalar
Taban URL: `http://localhost:3000`

- `GET /health`
  - Dönüş: `message`, `success`, `data`
  - `data.status` = `"okeyyyy"`
- `GET /users`
  - `id` path parametresi olmadığı için `message` içinde `undefined` görünebilir.
- `GET /users/:id`
  - `data.id` path parametresinden gelir.

Örnek:
```bash
curl http://localhost:3000/users/123
```

Örnek çıktı:
```json
{
  "message": "Welcome to the API 123",
  "success": true,
  "data": { "status": "ok", "id": "123" }
}
```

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
- `npm run dev` — tsx ile geliştirme sunucusu
- `npm run build` — TypeScript derleme
- `npm run start` — derlenmiş çıktıyı çalıştırır
