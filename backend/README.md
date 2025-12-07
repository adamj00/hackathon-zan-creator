
# ZANT – Zgłaszanie wypadków przy pracy dla osób prowadzących pozarolniczą działalność gospodarczą

## Wymagania

- Java 17+ (zalecana najnowsza LTS)
- Gradle (możesz użyć wrappera `./gradlew`)
- Docker (jeśli chcesz uruchomić zależne usługi przez `docker-compose`)

## Uruchomienie aplikacji

1. **Sklonuj repozytorium:**
   ```
git clone <adres-repozytorium>
cd hackathon-backend
   ```

2. **(Opcjonalnie) Uruchom zależne usługi przez Docker Compose:**
   ```
docker-compose up -d
   ```

3. **Zbuduj projekt:**
   ```
./gradlew build
   ```

4. **Uruchom aplikację:**
   ```
./gradlew bootRun
   ```
   lub
   ```
java -jar build/libs/hackathon-backend-<wersja>.jar
   ```

5. **Aplikacja będzie dostępna pod adresem:**
   ```
http://localhost:8080
   ```

6. **Dokumentacja API (Swagger UI):**
   ```
http://localhost:8080/swagger-ui/index.html
   ```