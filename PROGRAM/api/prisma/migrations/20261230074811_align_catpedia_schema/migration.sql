/*
  Warnings:

  - You are about to drop the column `breed` on the `CatpediaArticle` table. All the data in the column will be lost.
  - You are about to drop the column `summary` on the `CatpediaArticle` table. All the data in the column will be lost.
  - The `content` column on the `CatpediaArticle` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Added the required column `excerpt` to the `CatpediaArticle` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "CatpediaArticle" DROP COLUMN "breed",
DROP COLUMN "summary",
ADD COLUMN     "category" TEXT NOT NULL DEFAULT 'Perawatan',
ADD COLUMN     "excerpt" TEXT NOT NULL,
ADD COLUMN     "readTime" TEXT NOT NULL DEFAULT '3 menit baca',
DROP COLUMN "content",
ADD COLUMN     "content" TEXT[];
