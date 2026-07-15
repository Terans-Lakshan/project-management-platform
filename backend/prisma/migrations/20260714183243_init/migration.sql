-- AlterTable
ALTER TABLE `user` MODIFY `role` ENUM('ADMIN', 'PROJECT_MANAGER', 'TEAM_MEMBER') NOT NULL DEFAULT 'TEAM_MEMBER';

-- RenameIndex
ALTER TABLE `project` RENAME INDEX `Project_managerId_fkey` TO `Project_managerId_idx`;
