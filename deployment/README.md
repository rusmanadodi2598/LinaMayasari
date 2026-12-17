<!--
Tujuan: Panduan instalasi & operasional kartu statis (domain linamayasari.kentangtech.com).
Caller: DevOps / maintainer.
Dependensi: Docker, network bersama kentangtech, nginx publik kentangtech-nginx.
Side Effects: Menambah satu container ringan (256 MB, 0.3 vCPU) di network bersama.
-->

# Kartu 31 Desember - Deploy Docker

Kartu ini adalah situs statis (hasil build Vite). Container-nya menyajikan
`dist/` lewat nginx di port **8091** (internal, di-network bersama saja), lalu
nginx publik `kentangtech-nginx` melayani domain `linamayasari.kentangtech.com`
dan proxy ke container tersebut. Tidak ada port yang di-publish ke host.

## File

| File | Peran |
|---|---|
| `../../Dockerfile` | multi-stage: `node:22-alpine` build → `nginx:alpine` menyajikan `dist/` di :8091 |
| `../nginx/linamayasari-static.conf` | server statis internal di dalam container |
| `../nginx/linamayasari.kentangtech.com.conf` | vhost publik (HTTP→HTTPS + TLS + proxy ke :8091) |
| `docker-compose.yml` | service `linamayasari`, 0.3 vCPU / 256 MB, network bersama |
| `../../.dockerignore` | mengecilkan build context |

## Langkah

```bash
# 1. Build & jalankan container (di network bersama, tanpa publish host)
cd deployment/docker
LINAMAYASARI_NETWORK=kentangtech-stack_kentangtech-network docker compose up -d --build

# 2. Pasang vhost publik di nginx bersama, lalu reload
cp ../nginx/linamayasari.kentangtech.com.conf /home/rusmanadodi/kentangtech-stack/nginx/conf.d/
docker exec kentangtech-nginx nginx -t && docker exec kentangtech-nginx nginx -s reload

# 3. Smoke
docker exec linamayasari wget -qO- http://127.0.0.1:8091/ >/dev/null && echo "OK"
curl -sI https://linamayasari.kentangtech.com/ | head -3
```

## Catatan

- **Network**: default `kentangtech-stack_kentangtech-network` (sesuai referensi).
  Jika network publik di host bernama lain (mis. `kentangtech_stack`), set
  `LINAMAYASARI_NETWORK` ke nama yang benar.
- **Resource**: batas `0.3 vCPU / 256 MB` berlaku untuk container yang
  berjalan. Tahap `npm run build` memakai resource host (bukan batas ini).
- **TLS**: memakai shared Cloudflare Origin CA cert (`*.kentangtech.com`) di
  `/home/rusmanadodi/kentangtech-stack/certs/live/kentangtech.com/`; tidak perlu certbot.
- **Port 8091** hanya di-network bersama (DNS `linamayasari:8091`), tidak
  di-publish ke host.