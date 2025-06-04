/**
 * @typedef {import('typeorm').MigrationInterface} MigrationInterface
 */

/**
 * @class
 * @implements {MigrationInterface}
 */
export default class MovieMigrationTEST1749026163674 {
    name = 'MovieMigrationTEST1749026163674'

    async up(queryRunner) {
        await queryRunner.query(`
            CREATE TABLE "temporary_movie" (
                "id" integer PRIMARY KEY AUTOINCREMENT NOT NULL,
                "release_date" datetime NOT NULL
            )
        `);
        await queryRunner.query(`
            INSERT INTO "temporary_movie"("id", "release_date")
            SELECT "id",
                "release_date"
            FROM "movie"
        `);
        await queryRunner.query(`
            DROP TABLE "movie"
        `);
        await queryRunner.query(`
            ALTER TABLE "temporary_movie"
                RENAME TO "movie"
        `);
        await queryRunner.query(`
            CREATE TABLE "temporary_movie" (
                "id" integer PRIMARY KEY AUTOINCREMENT NOT NULL,
                "release_date" datetime NOT NULL,
                "title" varchar NOT NULL,
                "overview" varchar,
                "adult" boolean NOT NULL DEFAULT (1),
                "backdrop_path" varchar,
                "poster_path" varchar,
                "original_language" varchar NOT NULL DEFAULT ('en'),
                "genre_ids" integer array,
                "popularity" integer NOT NULL,
                "vote_average" integer,
                "vote_count" integer NOT NULL DEFAULT (0)
            )
        `);
        await queryRunner.query(`
            INSERT INTO "temporary_movie"("id", "release_date")
            SELECT "id",
                "release_date"
            FROM "movie"
        `);
        await queryRunner.query(`
            DROP TABLE "movie"
        `);
        await queryRunner.query(`
            ALTER TABLE "temporary_movie"
                RENAME TO "movie"
        `);
        await queryRunner.query(`
            CREATE TABLE "temporary_movie" (
                "id" integer PRIMARY KEY NOT NULL,
                "release_date" datetime NOT NULL,
                "title" varchar NOT NULL,
                "overview" varchar,
                "adult" boolean NOT NULL DEFAULT (1),
                "backdrop_path" varchar,
                "poster_path" varchar,
                "original_language" varchar NOT NULL DEFAULT ('en'),
                "genre_ids" integer array,
                "popularity" integer NOT NULL,
                "vote_average" integer,
                "vote_count" integer NOT NULL DEFAULT (0)
            )
        `);
        await queryRunner.query(`
            INSERT INTO "temporary_movie"(
                    "id",
                    "release_date",
                    "title",
                    "overview",
                    "adult",
                    "backdrop_path",
                    "poster_path",
                    "original_language",
                    "genre_ids",
                    "popularity",
                    "vote_average",
                    "vote_count"
                )
            SELECT "id",
                "release_date",
                "title",
                "overview",
                "adult",
                "backdrop_path",
                "poster_path",
                "original_language",
                "genre_ids",
                "popularity",
                "vote_average",
                "vote_count"
            FROM "movie"
        `);
        await queryRunner.query(`
            DROP TABLE "movie"
        `);
        await queryRunner.query(`
            ALTER TABLE "temporary_movie"
                RENAME TO "movie"
        `);
    }

    async down(queryRunner) {
        await queryRunner.query(`
            ALTER TABLE "movie"
                RENAME TO "temporary_movie"
        `);
        await queryRunner.query(`
            CREATE TABLE "movie" (
                "id" integer PRIMARY KEY AUTOINCREMENT NOT NULL,
                "release_date" datetime NOT NULL,
                "title" varchar NOT NULL,
                "overview" varchar,
                "adult" boolean NOT NULL DEFAULT (1),
                "backdrop_path" varchar,
                "poster_path" varchar,
                "original_language" varchar NOT NULL DEFAULT ('en'),
                "genre_ids" integer array,
                "popularity" integer NOT NULL,
                "vote_average" integer,
                "vote_count" integer NOT NULL DEFAULT (0)
            )
        `);
        await queryRunner.query(`
            INSERT INTO "movie"(
                    "id",
                    "release_date",
                    "title",
                    "overview",
                    "adult",
                    "backdrop_path",
                    "poster_path",
                    "original_language",
                    "genre_ids",
                    "popularity",
                    "vote_average",
                    "vote_count"
                )
            SELECT "id",
                "release_date",
                "title",
                "overview",
                "adult",
                "backdrop_path",
                "poster_path",
                "original_language",
                "genre_ids",
                "popularity",
                "vote_average",
                "vote_count"
            FROM "temporary_movie"
        `);
        await queryRunner.query(`
            DROP TABLE "temporary_movie"
        `);
        await queryRunner.query(`
            ALTER TABLE "movie"
                RENAME TO "temporary_movie"
        `);
        await queryRunner.query(`
            CREATE TABLE "movie" (
                "id" integer PRIMARY KEY AUTOINCREMENT NOT NULL,
                "release_date" datetime NOT NULL
            )
        `);
        await queryRunner.query(`
            INSERT INTO "movie"("id", "release_date")
            SELECT "id",
                "release_date"
            FROM "temporary_movie"
        `);
        await queryRunner.query(`
            DROP TABLE "temporary_movie"
        `);
        await queryRunner.query(`
            ALTER TABLE "movie"
                RENAME TO "temporary_movie"
        `);
        await queryRunner.query(`
            CREATE TABLE "movie" (
                "id" integer PRIMARY KEY AUTOINCREMENT NOT NULL,
                "name" varchar NOT NULL,
                "release_date" datetime NOT NULL
            )
        `);
        await queryRunner.query(`
            INSERT INTO "movie"("id", "release_date")
            SELECT "id",
                "release_date"
            FROM "temporary_movie"
        `);
        await queryRunner.query(`
            DROP TABLE "temporary_movie"
        `);
    }
}
