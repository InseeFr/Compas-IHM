FROM gitlab-registry.insee.fr/kubernetes/images/run/nginx:1.31.10-trixie AS runner

COPY --chown=$NGINX_USER:$NGINX_USER nginx.conf /etc/nginx/conf.d/default.conf
COPY --chown=$NGINX_USER:$NGINX_USER dist /usr/share/nginx/html
COPY --chown=$NGINX_USER:$NGINX_USER entrypoint.sh /docker-entrypoint.sh

RUN chmod 0555 /docker-entrypoint.sh

WORKDIR /usr/share/nginx/html
USER 101
ENTRYPOINT ["/docker-entrypoint.sh"]