@echo off
echo Starting BloodPing Application...

:: Start Backend
start "BloodPing Server" cmd /k "cd server && npm start"

:: Start Frontend
start "BloodPing Client" cmd /k "cd client && npm run dev"

echo Application started! 
echo Frontend: http://localhost:5173
echo Backend: http://localhost:5000
