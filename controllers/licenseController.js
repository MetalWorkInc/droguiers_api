const packageJson = require('../package.json');

exports.getLicenseInfo = (req, res) => {
  const licenseInfo = {
    projectName: packageJson.name,
    license: packageJson.license,
    version: packageJson.version,
    description: packageJson.description || 'API for managing droguiers data',
    dependencies: {
      express: {
        license: 'MIT',
        version: packageJson.dependencies.express
      },
      cors: {
        license: 'MIT',
        version: packageJson.dependencies.cors
      }
    },
    licenseText: 'ISC License - Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted, provided that the above copyright notice and this permission notice appear in all copies.'
  };
  res.json(licenseInfo);
};
