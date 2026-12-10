-- AlterTable: add the column, giving every existing row a valid value
ALTER TABLE "Service" ADD COLUMN "description" TEXT NOT NULL DEFAULT 'No description provided';

-- Remove the default so that new rows must supply a real description
ALTER TABLE "Service" ALTER COLUMN "description" DROP DEFAULT;

-- Database-level rules (the same idea as the latency CHECK constraint)
ALTER TABLE "Service" ADD CONSTRAINT "Service_description_not_blank" CHECK (btrim("description") <> '');
ALTER TABLE "Service" ADD CONSTRAINT "Service_description_max_length" CHECK (char_length("description") <= 500);