SELECT pg_stat_statements_reset();

-- Simulate normal queries
SELECT id, title FROM "Position" WHERE "isVisible" = true;
SELECT id, title FROM "Position" WHERE "isVisible" = true;
SELECT id, title FROM "Position" WHERE "isVisible" = true;

-- Simulate a heavy/complex query to find the latest application date per candidate
SELECT DISTINCT ON (c.id) 
  c.id, c."firstName", c."lastName", a.id as app_id, a."applicationDate", p.title, co.name
FROM "Candidate" c
JOIN "Application" a ON c.id = a."candidateId"
JOIN "Position" p ON a."positionId" = p.id
JOIN "Company" co ON p."companyId" = co.id
WHERE a."status" = 'IN_PROGRESS'
ORDER BY c.id, a."applicationDate" DESC;

SELECT DISTINCT ON (c.id) 
  c.id, c."firstName", c."lastName", a.id as app_id, a."applicationDate", p.title, co.name
FROM "Candidate" c
JOIN "Application" a ON c.id = a."candidateId"
JOIN "Position" p ON a."positionId" = p.id
JOIN "Company" co ON p."companyId" = co.id
WHERE a."status" = 'IN_PROGRESS'
ORDER BY c.id, a."applicationDate" DESC;

SELECT DISTINCT ON (c.id) 
  c.id, c."firstName", c."lastName", a.id as app_id, a."applicationDate", p.title, co.name
FROM "Candidate" c
JOIN "Application" a ON c.id = a."candidateId"
JOIN "Position" p ON a."positionId" = p.id
JOIN "Company" co ON p."companyId" = co.id
WHERE a."status" = 'IN_PROGRESS'
ORDER BY c.id, a."applicationDate" DESC;
