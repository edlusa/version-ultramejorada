<?php
// Vincular la conexión
include 'conexion.php';

// Verificar que se envió el formulario
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    
    // Declarar variables para DB con validación
    $nombre_completo = mysqli_real_escape_string($conexion, $_POST['nombre_completo']);
    $correo = mysqli_real_escape_string($conexion, $_POST['correo']);
    $usuario = mysqli_real_escape_string($conexion, $_POST['usuario']);
    $password = mysqli_real_escape_string($conexion, $_POST['password']);
    
    // Validar que los campos no estén vacíos
    if (empty($nombre_completo) || empty($correo) || empty($usuario) || empty($password)) {
        echo '
        <script>
            alert("Todos los campos son obligatorios");
            window.location = "../index.php";
        </script>';
        exit;
    }
    
    // Hash de la contraseña (IMPORTANTE para seguridad)
    $password_hash = password_hash($password, PASSWORD_DEFAULT);
    
    // Query preparado para evitar SQL Injection
    $query = "INSERT INTO usuarios(nombre_completo, correo, usuario, password) 
              VALUES (?, ?, ?, ?)";
    
    $stmt = mysqli_prepare($conexion, $query);
    
    if ($stmt) {
        mysqli_stmt_bind_param($stmt, "ssss", $nombre_completo, $correo, $usuario, $password_hash);
        $ejecutar = mysqli_stmt_execute($stmt);
        
        // Condición de grabado de los datos
        if($ejecutar){
            echo '
            <script>
                alert("Usuario almacenado exitosamente");
                window.location = "../index.php";
            </script>';
        } else {
            echo '
            <script>
                alert("Error al almacenar usuario. Intente de nuevo");
                window.location = "../index.php";
            </script>';
        }
        
        mysqli_stmt_close($stmt);
    } else {
        echo '
        <script>
            alert("Error en la consulta");
            window.location = "../index.php";
        </script>';
    }
    
} else {
    echo '
    <script>
        alert("Método no permitido");
        window.location = "../index.php";
    </script>';
}

mysqli_close($conexion);
?>