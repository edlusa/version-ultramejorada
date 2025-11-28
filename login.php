<?php

//Inicio a la sesión

session_start();



include 'conexion.php';



$correo = $_POST['correo'];

$password = $_POST['password'];



$validar_login = mysqli_query($conexion, "SELECT * FROM usuarios 

        WHERE correo='$correo' and password='$password'");



if(mysqli_num_rows($validar_login)>0){

  $_SESSION['usuario']=$correo;

  header("location: ../bienvenidos.php");

  exit();

}else{

  echo'

    <script>

      alert("Usuario no existe, por favor verifique sus datos introducidos");

      windows.location = "../index.php";

    </script>';

    exit();

}

?>