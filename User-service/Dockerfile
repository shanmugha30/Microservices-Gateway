FROM eclipse-temurin:17-jre
EXPOSE 8082
ADD target/user-service.jar user-service.jar
ENTRYPOINT ["java","-jar","/user-service.jar"]