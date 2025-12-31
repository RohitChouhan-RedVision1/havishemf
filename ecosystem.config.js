module.exports = {
  apps: [
    {
      name: "havishemfuc", // Name of the application
      script: "node_modules/next/dist/bin/next", // Using npm to run the app
      args: "start", // Start command for the app
      cwd: "/rvdata/rvapps/havishemfuc", // The project directory (path to your Next.js app)
      env: {
        NODE_ENV: "production", // Default environment variables
        PORT: 3081,
      },
      env_file: "/rvdata/rvtools/env-files/havishemfuc.env", // Path to the custom .env file
    },
  ],
};