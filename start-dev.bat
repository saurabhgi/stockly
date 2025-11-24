@echo off
echo Starting Inventory Management SaaS Application...
echo.

echo Installing dependencies...
echo.

echo Installing client dependencies...
cd client
call npm install
if %errorlevel% neq 0 (
    echo Error installing client dependencies
    pause
    exit /b 1
)

echo.
echo Installing server dependencies...
cd ..\server
call npm install
if %errorlevel% neq 0 (
    echo Error installing server dependencies
    pause
    exit /b 1
)

echo.
echo Setting up environment files...
if not exist .env (
    copy .env.example .env
    echo Created server/.env from template
)

cd ..\client
if not exist .env (
    copy .env.example .env
    echo Created client/.env from template
)

echo.
echo Setup complete! Starting development servers...
echo.
echo Open two terminals and run:
echo Terminal 1: cd server ^&^& npm run dev
echo Terminal 2: cd client ^&^& npm run dev
echo.
echo Or use Docker: docker-compose up
echo.
pause
