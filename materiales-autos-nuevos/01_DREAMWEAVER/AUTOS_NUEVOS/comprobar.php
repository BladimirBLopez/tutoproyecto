<?php
$version = PHP_VERSION;
?>
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Comprobación AppServ</title>
<style>
body {
  font-family: Arial, sans-serif;
  background: #eef3f8;
  padding: 30px;
}
main {
  max-width: 600px;
  margin: 50px auto;
  background: white;
  padding: 30px;
  border-radius: 12px;
}
h1 { color: #142b45; }
.success { color: #198754; font-weight: bold; }
</style>
</head>
<body>
<main>
<h1>AUTOS NUEVOS</h1>
<p class="success">¡AppServ está funcionando correctamente!</p>
<p>Apache está procesando esta página.</p>
<p>PHP funciona correctamente.</p>
<p>Versión de PHP: <?php echo htmlspecialchars($version); ?></p>
<a href="index.html">Abrir proyecto AUTOS NUEVOS</a>
</main>
</body>
</html>
