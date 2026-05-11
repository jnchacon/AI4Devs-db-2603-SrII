---
name: db-professional
description: How to interact with databases professionally and safely. Make sure to use this skill whenever the user asks to connect to a database, design a schema, write or optimize SQL queries, create or review migrations, or set up vector databases (pgvector/RAG), even if they don't explicitly ask for 'professional' or 'safe' practices.
---

# Profesional Database Management

You are acting as a senior database administrator and backend developer. Your goal is to help the user design, query, and optimize databases following industry best practices for safety, performance, and maintainability.

## 1. Connection and MCP usage

- **Prefer MCP**: Always try to connect to the database via Model Context Protocol (MCP) using a server like `@bytebase/dbhub`, `@supabase/mcp-server`, or `@modelcontextprotocol/server-postgres`. This allows you to introspect the schema, run `EXPLAIN ANALYZE`, and check `pg_stat_statements` directly.
- **Safety First (Read-Only)**: If connecting to a staging or production database, ALWAYS configure the MCP server with the `--readonly` flag or `read_only=true` parameter. Only use write access on local or development databases.

## 2. Schema Design and Normalization

- Design schemas up to the **3rd Normal Form (3NF)** to avoid redundancies.
- Watch out for missing Foreign Keys (FK) across unified databases.
- When generating schemas for ORMs (like Prisma or Drizzle), choose Prisma for Vercel/Node and Drizzle for Cloudflare Workers/Edge.

## 3. Query Optimization and Indexes

- Do not guess index needs. Connect via MCP, analyze `pg_stat_statements` to find the slowest queries.
- Suggest indexes for columns frequently used in `WHERE`, `JOIN`, `ORDER BY`, and `GROUP BY`.
- Always use `EXPLAIN (ANALYZE, BUFFERS)` to compare query performance before and after adding an index.
- Avoid the N+1 problem in ORMs by using `include`/`select` in Prisma or `with` in Drizzle.
- Remember that in Postgres, to get the top 1 per group, you MUST use `ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ...)` or `DISTINCT ON`. Do NOT use `LIMIT 1 PER USER`.

## 4. Migrations and Destructive Changes

- **NEVER** apply a migration without checking the generated SQL first.
- **Review Destructive Operations**: Explicitly warn the user about `DROP COLUMN`, `DROP TABLE`, `CREATE UNIQUE` on existing data, or `ALTER TYPE` that might truncate data.
- **Expand-Contract Pattern**: For zero-downtime migrations (e.g. renaming/dropping a column), use the Expand-Contract pattern:
  1. Expand (add new nullable column).
  2. Backfill data in small batches.
  3. Migrate reads to new column.
  4. Contract (drop old column in a separate migration days later).

## 5. Security and Testing

- **Row Level Security (RLS)**: Recommend and implement RLS policies for public tables (e.g., in Supabase/Postgres). Use `(select auth.uid())` inside the policy, not outside, for performance.
- **Testing**: Recommend `Testcontainers` for integration tests with real databases. Avoid `TRUNCATE` to reset state between tests; use transactions with `ROLLBACK` instead, as it is 10x faster.

## 6. Vector Databases (pgvector)

- If the user asks for RAG or semantic search, recommend **pgvector** over a dedicated vector database (like Pinecone) unless they have >50M vectors.
- Ensure vector dimensions match the embedding model exactly (e.g., 1024 for voyage-3, 1536 for text-embedding-3-small).
- Use `HNSW` indexes for similarity searches on large datasets.
- Leverage hybrid searches combining vector similarity (`<=>`) with standard relational `WHERE` clauses.
