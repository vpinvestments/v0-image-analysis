-- Fix KYC status for users who should be able to fill out the form
UPDATE users 
SET kyc_status = 'not_started' 
WHERE kyc_status IS NULL 
   OR (kyc_status = 'pending' AND id NOT IN (
       SELECT DISTINCT user_id FROM kyc_data WHERE user_id IS NOT NULL
   ));

-- Verify the changes
SELECT email, name, kyc_status, created_at 
FROM users 
ORDER BY created_at DESC;
