
  # Rainwater Harvesting Calculator UI

  This is a code bundle for Rainwater Harvesting Calculator UI. The original project is available at https://www.figma.com/design/f45bfTussVWaaoCEcHFg2C/Rainwater-Harvesting-Calculator-UI.

  ## Running the code

  ### Frontend
  Run `npm i` to install the dependencies.
  Run `npm run dev` to start the development server.

  ### Backend
  Run `cd server && npm i` to install backend dependencies.
  Run `npm run server` to start the backend server.

  ### Both
  Run `npm run start:all` to start both frontend and backend together.

  ## API Endpoint

  POST `/api/calculate` - Calculate rainwater harvest potential
  - Body: `{ "roofArea": number, "rainfall": number, "efficiency": number }`
  - Returns: Calculated harvest volume in cubic meters
  