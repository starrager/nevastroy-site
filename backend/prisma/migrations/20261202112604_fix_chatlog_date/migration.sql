/*
  Warnings:

  - You are about to drop the column `createdAd` on the `ChatLog` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_ChatLog" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "question" TEXT NOT NULL,
    "answer" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_ChatLog" ("answer", "id", "question") SELECT "answer", "id", "question" FROM "ChatLog";
DROP TABLE "ChatLog";
ALTER TABLE "new_ChatLog" RENAME TO "ChatLog";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
