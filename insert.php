<?php

include("dbConnection.php");

$data = stripslashes(file_get_contents("php://input"));
$mydata = json_decode($data, true);
$id = $mydata['id'];
$name = $mydata['name'];
$email = $mydata['email'];
$password = $mydata['password'];

if (!empty($name) && !empty($email) && !empty($password)) {
    // $sql = "Insert into student(name,email,password) values ('$name','$email','$password')";
    $sql = "Insert into student(id,name,email,password) values ('$id','$name','$email','$password') ON DUPLICATE KEY UPDATE name='$name', email='$email', password='$password' ";
    if ($conn->query($sql) == TRUE) {
        echo "Student Saved Successfully";
    } else {
        echo "Unable To Save Student";
    }
} else {
    echo "Fill All Fields";
}
