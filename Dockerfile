FROM oven/bun:1.4.4@sha256:1d22548f177f4ff38e0c15baa3c2c46c6c2060ba2d1bc573bb4720b407548f1d
WORKDIR /tools
COPY package.json bun.lock ./
RUN bun install --ignore-scripts --no-cache --frozen-lockfile
COPY observeSkillExample.ts .
WORKDIR /test
ARG PACKAGE
ARG VERSION
RUN bun -e 'await Bun.write("package.json", JSON.stringify({dependencies:{[Bun.env.PACKAGE]:Bun.env.VERSION},trustedDependencies:[]}))' && bun install --ignore-scripts --no-cache && bun -e 'const p=await Bun.file("node_modules/"+Bun.env.PACKAGE+"/package.json").json(); if(p.name!==Bun.env.PACKAGE||p.version!==Bun.env.VERSION)process.exit(1)'
USER 65534:65534
ENTRYPOINT ["bun","--no-install","/tools/observeSkillExample.ts"]
