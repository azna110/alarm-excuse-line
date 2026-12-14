import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I did wake you — 7:00, 7:09, 7:18, 7:27. After the fourth snooze slap, I filed for divorce and left custody of your mornings to your bad decisions.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
