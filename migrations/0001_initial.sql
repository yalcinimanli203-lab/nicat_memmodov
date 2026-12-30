PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS app_state (
  id TEXT PRIMARY KEY CHECK (id = 'main'),
  state_json TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

INSERT OR IGNORE INTO app_state (id, state_json) VALUES (
  'main',
  '{"students":[{"name":"Yalçın İmanlı","code":"NM-7K4P2Q"},{"name":"Muradlı Murad","code":"NM-9D6R3W"},{"name":"Məmmədova Türkan","code":"NM-4H8T5N"},{"name":"Seyfəddinli Emil","code":"NM-2F7M9C"},{"name":"Bayramov Hüseyn","code":"NM-6J3P8A"},{"name":"Allahverdili Əlyar","code":"NM-5Q2V7L"}],"tests":[],"results":[],"notes":[],"tasks":[],"lessons":[],"customSections":[],"content":{"headline":"Fizikanı anlamaq dünyanı dərk etməyin yoludur.","intro":"Nicat Məmmədov ilə məqsədyönlü fizika hazırlığı, müntəzəm sınaqlar və hər şagirdin inkişafını izləməyə imkan verən vahid tədris platforması.","about":""},"profile":{"name":"Nicat Məmmədov","about":"","experience":""}}'
);
