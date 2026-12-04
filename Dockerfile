FROM nginx:alpine
COPY dnb/ /usr/share/nginx/html/dnb/
COPY preview-nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 8080
