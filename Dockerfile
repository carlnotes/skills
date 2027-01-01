FROM oven/bun:1.4.4@sha256:1d22548f177f4ff38e0c15baa3c2c46c6c2060ba2d1bc573bb4720b407548f1d
WORKDIR /tools
COPY package.json bun.lock ./
RUN bun install --ignore-scripts --no-cache --frozen-lockfile
COPY installPackage.ts versionRange.ts observeSkillExample.ts ./
WORKDIR /test
ARG PACKAGE
ARG VERSION
ARG PEER
RUN bun --no-install /tools/installPackage.ts
USER 65534:65534
ENTRYPOINT ["bun","--no-install","/tools/observeSkillExample.ts"]
