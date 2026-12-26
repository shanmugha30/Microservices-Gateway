FROM eclipse-temurin:17-jre
EXPOSE 8083
ADD target/content-service.jar content-service.jar
ENTRYPOINT ["java","-jar","/content-service.jar"]