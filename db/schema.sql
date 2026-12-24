-- D1 / SQLite
PRAGMA defer_foreign_keys = on;

CREATE TABLE IF NOT EXISTS  "main"."products"(
  "i"  INTEGER PRIMARY KEY AUTOINCREMENT,
  "number" TEXT NOT NULL,
  "code" TEXT NOT NULL,
  "fullcode" TEXT NOT NULL,
  "type" TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS  "main"."refs"(
  "i"  INTEGER PRIMARY KEY AUTOINCREMENT,
  "anchor" INTEGER NOT NULL,
  "code" TEXT NOT NULL,
  "fullcode" TEXT NOT NULL,
  "brand" TEXT NOT NULL,
  FOREIGN KEY ("anchor") REFERENCES "products"("i")
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS  "main"."replaces"(
  "i" INTEGER PRIMARY KEY AUTOINCREMENT,
  "x" INTEGER NOT NULL,
  "y" INTEGER NOT NULL,
  FOREIGN KEY ("x") REFERENCES "products"("i")
  FOREIGN KEY ("y") REFERENCES "products"("i")
);
