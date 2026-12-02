FROM mcr.microsoft.com/devcontainers/javascript-node:26

RUN apt-get update \
    && apt-get -y install -y --no-install-recommends curl bzip2 ca-certificates \
    && ARCH="$(dpkg --print-architecture)" \
    && curl -fsSL "https://github.com/microsoft/go-sqlcmd/releases/latest/download/sqlcmd-linux-${ARCH}.tar.bz2" \
       | tar jxv -C /usr/local/bin sqlcmd \
    && rm -rf /var/lib/apt/lists/* \
    # test before concluding build \
    && sqlcmd --version
