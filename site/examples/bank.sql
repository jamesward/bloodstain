-- Units in the bank that expire within a week, by type.
SELECT blood_type, COUNT(*) AS units, MIN(expires_on) AS first_to_go
FROM units
WHERE expires_on < CURRENT_DATE + INTERVAL '7 days'
  AND status = 'available'
GROUP BY blood_type
ORDER BY units DESC;
