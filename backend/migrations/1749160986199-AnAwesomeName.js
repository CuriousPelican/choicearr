/**
 * @typedef {import('typeorm').MigrationInterface} MigrationInterface
 */

/**
 * @class
 * @implements {MigrationInterface}
 */
export default class AnAwesomeName1749160986199 {
    name = 'AnAwesomeName1749160986199'

    async up(queryRunner) {
        await queryRunner.query(`
            CREATE TABLE "temporary_movie" (
                "id" integer PRIMARY KEY NOT NULL,
                "release_date" date NOT NULL,
                "title" varchar NOT NULL,
                "overview" text,
                "adult" boolean NOT NULL DEFAULT (1),
                "backdrop_path" varchar,
                "poster_path" varchar,
                "original_language" varchar NOT NULL DEFAULT ('en'),
                "genre_ids" integer array,
                "popularity" float NOT NULL,
                "vote_average" float,
                "vote_count" integer NOT NULL DEFAULT (0),
                "director" varchar,
                "keyword_ids" varchar array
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
                    "vote_count",
                    "director"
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
                "vote_count",
                "director"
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
                "release_date" date NOT NULL,
                "title" varchar NOT NULL,
                "overview" text,
                "adult" boolean NOT NULL DEFAULT (1),
                "backdrop_path" varchar,
                "poster_path" varchar,
                "original_language" varchar NOT NULL DEFAULT ('en'),
                "genre_ids" integer array,
                "popularity" float NOT NULL,
                "vote_average" float,
                "vote_count" integer NOT NULL DEFAULT (0),
                "director" varchar,
                "keyword_ids" varchar array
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
                    "vote_count",
                    "director",
                    "keyword_ids"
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
                "vote_count",
                "director",
                "keyword_ids"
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
                "id" integer PRIMARY KEY NOT NULL,
                "release_date" date NOT NULL,
                "title" varchar NOT NULL,
                "overview" text,
                "adult" boolean NOT NULL DEFAULT (1),
                "backdrop_path" varchar,
                "poster_path" varchar,
                "original_language" varchar NOT NULL DEFAULT ('en'),
                "genre_ids" integer array,
                "popularity" float NOT NULL,
                "vote_average" float,
                "vote_count" integer NOT NULL DEFAULT (0),
                "director" varchar,
                "keyword_ids" varchar array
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
                    "vote_count",
                    "director",
                    "keyword_ids"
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
                "vote_count",
                "director",
                "keyword_ids"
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
                "id" integer PRIMARY KEY NOT NULL,
                "release_date" date NOT NULL,
                "title" varchar NOT NULL,
                "overview" text,
                "adult" boolean NOT NULL DEFAULT (1),
                "backdrop_path" varchar,
                "poster_path" varchar,
                "original_language" varchar NOT NULL DEFAULT ('en'),
                "genre_ids" integer array,
                "popularity" float NOT NULL,
                "vote_average" float,
                "vote_count" integer NOT NULL DEFAULT (0),
                "director" varchar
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
                    "vote_count",
                    "director"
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
                "vote_count",
                "director"
            FROM "temporary_movie"
        `);
        await queryRunner.query(`
            DROP TABLE "temporary_movie"
        `);
    }
}
