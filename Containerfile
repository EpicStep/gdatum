ARG IMG_TAG=nonroot@sha256:8ce6dd87e9823c5b48dcfb2c8604714ccb351ce59607327bcc4957448da279b5

FROM gcr.io/distroless/static-debian13:${IMG_TAG}

ARG TARGETPLATFORM
COPY --chown=nonroot:nonroot ${TARGETPLATFORM}/gdatum ./gdatum

EXPOSE 8080 8081

USER 65532:65532

ENTRYPOINT ["./gdatum"]
