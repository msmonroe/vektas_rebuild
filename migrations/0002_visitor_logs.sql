CREATE TABLE IF NOT EXISTS visitor_logs (
  id TEXT PRIMARY KEY,
  visited_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  hostname TEXT NOT NULL,
  path TEXT NOT NULL,
  status INTEGER NOT NULL,
  referrer_host TEXT,
  user_agent TEXT,
  country TEXT,
  region TEXT,
  city TEXT,
  asn INTEGER,
  as_organization TEXT,
  traffic_type TEXT NOT NULL CHECK (traffic_type IN ('possible_bot','browser_or_unknown'))
);
CREATE INDEX IF NOT EXISTS visitor_logs_visited_at ON visitor_logs(visited_at);
