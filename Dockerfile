FROM nginx:alpine
COPY deepa/ /usr/share/nginx/html/
COPY deepa/ /usr/share/nginx/html/deepa/
COPY default.conf /etc/nginx/conf.d/default.conf
