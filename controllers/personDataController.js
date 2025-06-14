exports.getNombres = (req, res) => {
  const nombres = ['Ana', 'Luis', 'Carlos', 'María', 'Sofía'];
  res.json(nombres);
};