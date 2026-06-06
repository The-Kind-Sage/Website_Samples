# TODO

## PostgreSQL (Neon) configuration updates
- [x] Update `backend/src/main/resources/application-postgres.properties` to default to SSL-enabled Neon connection settings (sslmode=require & channel_binding=require) when building the JDBC URL.
- [x] Update `backend/src/main/resources/application.properties` to remove accidental `sslmode=disable` default and align production JDBC URL behavior with Neon.

- [x] Verify by running backend locally with `SPRING_PROFILES_ACTIVE=postgres` and setting `DB_JDBC_URL` (or host/user/pass variables).


