FROM node:26-alpine@sha256:0b8e30cad39525bc7475b098af04fae90f37a981945a51bc129288087ec9129f AS build
ARG PUBLIC_SITE_URL=https://tools.recica.dev
ARG PUBLIC_INDEXING_ENABLED=false
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
ENV PUBLIC_SITE_URL="$PUBLIC_SITE_URL"
ENV PUBLIC_INDEXING_ENABLED="$PUBLIC_INDEXING_ENABLED"
WORKDIR /app

# Node 26 ships without Corepack: install the pnpm pinned in packageManager.
RUN npm install --global pnpm@11.29.0

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm run build

FROM ghcr.io/nginx/nginx-unprivileged:1.31.10-alpine3.24@sha256:2f67b750ab262c5821e067286dd0dc1adaee0ee8418fbe4956e751ac614b668a AS runtime

COPY nginx/default.conf /etc/nginx/conf.d/default.conf
COPY nginx/security-headers.conf /etc/nginx/security-headers.conf
COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
	CMD wget -q -O - http://127.0.0.1:8080/health | grep -qx OK
