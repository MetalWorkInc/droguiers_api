exports.getLicenseInfo = (req, res) => {
  const licenseInfo = {
    projectName: 'droguiers_api',
    license: 'ISC',
    version: '1.0.0',
    description: 'API for managing droguiers data',
    dependencies: {
      express: {
        license: 'MIT',
        version: '^5.1.0'
      },
      cors: {
        license: 'MIT',
        version: '^2.8.5'
      }
    },
    licenseText: 'ISC License - Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted, provided that the above copyright notice and this permission notice appear in all copies.'
  };
  res.json(licenseInfo);
};
