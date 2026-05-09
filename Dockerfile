FROM node:18-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .

ARG VITE_SUPABASE_URL
ARG VITE_SUPABASE_ANON_KEY
ARG VITE_IMAGEKIT_URL_ENDPOINT
ARG VITE_IMAGEKIT_PUBLIC_KEY
ARG VITE_EMAIL_SERVICE_ID
ARG VITE_EMAIL_TEMPLATE_ID
ARG VITE_EMAIL_PUBLIC_KEY
ARG VITE_EMAIL_USER_ID
ARG VITE_UPI_ID
ARG VITE_ADMIN_PASSWORD

ENV VITE_SUPABASE_URL=https://cxggrcheklkoesqzzhhj.supabase.co
ENV VITE_SUPABASE_ANON_KEY=sb_publishable_ENgcMZV_n_fCYPjxwggM3Q_vRDpxX_H
ENV VITE_IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/aursh
ENV VITE_IMAGEKIT_PUBLIC_KEY=public_NwtNrieItLRS2szB66XaCEGXVPA=x
ENV VITE_EMAIL_SERVICE_ID=service_d6peaha
ENV VITE_EMAIL_TEMPLATE_ID=template_goc6b3
ENV VITE_EMAIL_USER_ID=5Raqcc05EDZdqfhT8
ENV VITE_UPI_ID=swayamg2005@okhdfcbank
ENV VITE_ADMIN_PASSWORD=admin123

RUN npm run build

FROM nginx:alpine AS runner
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
