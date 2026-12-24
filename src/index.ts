import { Hono } from "hono";
import type { Context } from "hono";

type Env = { DB: D1Database; DBT: D1Database };
type AppContext = Context<{ Bindings: Env }>;

const app = new Hono<{ Bindings: Env }>();

app.get("/", async (c) => c.text("ok"));

/**
 * 获取当前请求上下文中的数据库实例
 */
const currentdb = (c: AppContext) => c.env.DBT;

app.get("/api/search", async (c) => {
  let code = c.req.query("code");
  if (!code) return c.json({ error: "code is required" }, 400);
  code = code.replace(/[^a-zA-Z0-9\u4e00-\u9fa5]/g, "").toUpperCase(); // filter the chars.

  const db = currentdb(c);

  // 1. 查 references（保留全部列）
  const { results: references } = await db
    .prepare(
      'SELECT fullcode,anchor,brand FROM main."refs" WHERE code LIKE ? LIMIT ? OFFSET ?',
    )
    .bind(`${code}%`, 5, 0)
    .run();

  if (references.length === 0)
    return c.json({ msg: "没有找到对应的编号" }, 404);

  // 2. 收集 anchor，去重后查 products
  const anchors = [
    ...new Set(
      references.map((r: any) => r.anchor).filter((a: any) => a != null),
    ),
  ];

  if (anchors.length === 0) return c.json({ msg: "编号没有关联的产品" }, 404);

  const placeholders = anchors.map(() => "?").join(",");
  const { results: products } = await db
    .prepare(
      `SELECT i,fullcode,type FROM main.products WHERE i IN (${placeholders})`,
    )
    .bind(...anchors)
    .run();

  // 3. 组装成嵌套结构
  return c.json({ references, products });
});

export default app;
