# @file      Dockerfile
# @for       Membangun situs statis lalu menyajikannya lewat nginx.
# @uses      node:22-alpine, nginx:alpine, deployment/nginx/linamayasari-static.conf
# @reason    Satu image membawa hasil build dan server statis untuk deploy.
# @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
# @layer     config
# @stability experimental
# @since     2026-12-08

# ---- build ----
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# ---- runtime ----
FROM nginx:alpine
RUN rm -f /etc/nginx/conf.d/default.conf
COPY deployment/nginx/linamayasari-static.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8091
HEALTHCHECK --interval=30s --timeout=5s --retries=5 --start-period=15s \
  CMD wget -qO- http://127.0.0.1:8091/ >/dev/null || exit 1