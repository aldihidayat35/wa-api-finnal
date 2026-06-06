-- Add compound index untuk query findAll() yang orderBy createdAt desc
-- dan sering filter by status. Online DDL di MySQL 8 (tidak lock tabel).
CREATE INDEX `sessions_status_created_at_idx` ON `sessions`(`status`, `created_at` DESC);
