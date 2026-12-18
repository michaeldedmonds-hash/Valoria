export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname !== "/api/release-poll") {
      return env.ASSETS.fetch(request);
    }

    const id = request.headers.get("X-Voter-ID");

    if (!id || !/^[0-9a-f-]{36}$/i.test(id)) {
      return Response.json({ error: "Invalid ID" }, { status: 400 });
    }

    if (request.method === "POST") {
      const { choice } = await request.json();

      if (!["early", "finished"].includes(choice)) {
        return Response.json({ error: "Invalid vote" }, { status: 400 });
      }

      await env.POLL_DB.prepare(
        "INSERT INTO release_votes (voter, choice) VALUES (?, ?) ON CONFLICT(voter) DO UPDATE SET choice=excluded.choice"
      ).bind(id, choice).run();
    }

    const rows = await env.POLL_DB.prepare(
      "SELECT choice, COUNT(*) AS count FROM release_votes GROUP BY choice"
    ).all();

    const mine = await env.POLL_DB.prepare(
      "SELECT choice FROM release_votes WHERE voter = ?"
    ).bind(id).first();

    const result = {
      early: 0,
      finished: 0,
      choice: mine?.choice ?? null
    };

    for (const row of rows.results) {
      result[row.choice] = row.count;
    }

    return Response.json(result, {
      headers: { "Cache-Control": "no-store" }
    });
  }
};
