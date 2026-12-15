import { query } from "@/infra/database";

const DATABASE_STATUS_QUERY = `
  SELECT
    split_part(current_setting('server_version'), ' ', 1) AS version,
    current_setting('max_connections')::int AS max_connections,
    (
      SELECT count(*)::int
      FROM pg_stat_activity
      WHERE datname = current_database()
    ) AS opened_connections
`;

export async function GET() {
  const updatedAt = new Date().toISOString();

  try {
    const { rows } = await query(DATABASE_STATUS_QUERY);

    return Response.json({
      updated_at: updatedAt,
      dependencies: { database: rows[0] },
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      { message: "Não foi possível consultar o banco de dados." },
      { status: 503 },
    );
  }
}
