-- D1 / SQLite

INSERT OR REPLACE INTO "products" ("i", "number", "code", "fullcode", "type") VALUES
  (1, '1637', 'TO1637', 'TO-1637', '机油滤清器'),
  (2, '1638', 'TO1638', 'TO-1638', '机油滤清器'),
  (3, '1726', 'TO1726', 'TO-1726', '机油滤清器');

INSERT OR REPLACE INTO "refs" ("anchor", "code", "fullcode", "brand") VALUES
  (1, '123456', '12-34-56', 'ABCD'),
  (1, '1234NN', '12-34/NN', 'ABCD'),
  (3, '11568', '115/68', 'EFG');

INSERT OR REPLACE INTO "replaces" (x, y) VALUES
  (1, 2);
