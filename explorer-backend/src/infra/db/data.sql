CREATE DATABASE IF NOT EXISTS file_explorer CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE file_explorer;

-- Folders
CREATE TABLE folders (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  parent_id BIGINT UNSIGNED NULL,
  path TEXT NOT NULL,                          -- full path (e.g. /, /docs, /docs/specs)
  depth INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_folders_parent FOREIGN KEY (parent_id) REFERENCES folders(id) ON DELETE CASCADE
);

-- Files
CREATE TABLE files (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  folder_id BIGINT UNSIGNED NOT NULL,
  name VARCHAR(255) NOT NULL,
  size_bytes BIGINT UNSIGNED DEFAULT 0,
  mime_type VARCHAR(255) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_files_folder FOREIGN KEY (folder_id) REFERENCES folders(id) ON DELETE CASCADE
);

-- Indexing (skala besar)
CREATE INDEX idx_folders_parent ON folders(parent_id);
CREATE INDEX idx_folders_name ON folders(name);
CREATE INDEX idx_folders_depth ON folders(depth);
CREATE INDEX idx_files_folder ON files(folder_id);
CREATE INDEX idx_files_name ON files(name);

-- Seed minimal
INSERT INTO folders (id, name, parent_id, path, depth) VALUES
  (1, 'root', NULL, '/', 0),
  (2, 'Documents', 1, '/Documents', 1),
  (3, 'Pictures', 1, '/Pictures', 1),
  (4, 'Projects', 2, '/Documents/Projects', 2);

INSERT INTO files (folder_id, name, size_bytes, mime_type) VALUES
  (2, 'resume.pdf', 123456, 'application/pdf'),
  (3, 'holiday.jpg', 234567, 'image/jpeg'),
  (4, 'readme.md', 9876, 'text/markdown');
