/*
  Warnings:

  - Added the required column `dbType` to the `DatabaseConnection` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `databaseconnection` DROP FOREIGN KEY `DatabaseConnection_userId_fkey`;

-- DropIndex
DROP INDEX `DatabaseConnection_userId_fkey` ON `databaseconnection`;

-- AlterTable
ALTER TABLE `databaseconnection` ADD COLUMN `dbType` VARCHAR(191) NOT NULL;

-- AddForeignKey
ALTER TABLE `DatabaseConnection` ADD CONSTRAINT `DatabaseConnection_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
