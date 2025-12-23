FROM eclipse-temurin:17-jdk-alpine AS build

WORKDIR /app

COPY pom.xml .
COPY src ./src

RUN ./mvnw -v || true

RUN apt-get update && apk add --no-cache maven

RUN mvn -q -e -B clean package -DskipTests

FROM eclipse-temurin:17-jre-alpine

WORKDIR /app

COPY target/khatabook-backend-0.0.1-SNAPSHOT.jar app.jar

ENV DB_HOST=mysql
ENV DB_NAME=khatabook
ENV DB_USER=root
ENV DB_PASSWORD=Vishu@682005
ENV JWT_SECRET=MyVerySecretJwtKeyForKhatabook1234567890MyVerySecretJwtKey
ENV JWT_EXPIRATION_MS=86400000

EXPOSE 8080

ENTRYPOINT ["java","-jar","app.jar"]


