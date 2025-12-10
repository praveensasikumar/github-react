<?php
// Database connection settings
include_once "config.php";  

// Connect to MySQL
$conn = new mysqli($host, $user, $pass, $db);

// Check connection
if ($conn->connect_error) {
    echo "<script>
            alert('❌ Connection failed: " . addslashes($conn->connect_error) . "');
            window.history.back();
          </script>";
    exit;
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name    = $_POST['name'];
    $email   = $_POST['email'];
    $phone   = $_POST['phone'];
    $message = $_POST['message'];

    // Save into DB
    $stmt = $conn->prepare("INSERT INTO contact (name, email, phone, message) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("ssss", $name, $email, $phone, $message);

    if ($stmt->execute()) {

        // --------- EMAIL PART ---------
        $myemail = "ticklingtummy.cbe@gmail.com";  // main email
        $remote_address = $_SERVER['REMOTE_ADDR'];
        $host_address   = gethostbyaddr($_SERVER['REMOTE_ADDR']);

        // ✅ Admin Email
        $to = $myemail; 
        $subject = "New Reservation from Tickling Tummy Website";
        $headers = "MIME-Version: 1.0\r\n";
        $headers .= "Content-type:text/html;charset=UTF-8\r\n";
        $headers .= 'From: Tickling Tummy <no-reply@'.$_SERVER['SERVER_NAME'].'>' . "\r\n";
        $headers .= 'Cc: backupmail@gmail.com' . "\r\n"; // optional extra copies

        $emailContent = "<html><body>
        <table width='800' border='1' cellpadding='6' cellspacing='0' style='border-collapse: collapse;'>
            <tr><td><strong>Name</strong></td><td>$name</td></tr>
            <tr><td><strong>Email</strong></td><td>$email</td></tr>
            <tr><td><strong>Phone</strong></td><td>$phone</td></tr>
            <tr><td><strong>Message</strong></td><td>$message</td></tr>
            <tr><td><strong>IP Address</strong></td><td>$remote_address</td></tr>
            <tr><td><strong>Host Address</strong></td><td>$host_address</td></tr>
        </table>
        </body></html>";

        mail($to, $subject, $emailContent, $headers);

        // ✅ Auto-reply to User
        if (!empty($email)) {
            $to2 = $email;
            $subject2 = "Thank You for Contacting Tickling Tummy 🍴";
            $autoReplyHeaders = "MIME-Version: 1.0\r\n";
            $autoReplyHeaders .= "Content-type:text/html;charset=UTF-8\r\n";
            $autoReplyHeaders .= "From: Tickling Tummy <no-reply@".$_SERVER['SERVER_NAME'].">\r\n";

            $autoReplyContent = "Hello $name,<br><br>
            Thank you for reaching out to <b>Tickling Tummy</b>. <br>
            We’ve received your message and our team will contact you shortly.<br><br>
            🍽️ Stay Hungry, Stay Happy!<br><br>
            – Team Tickling Tummy";

            mail($to2, $subject2, $autoReplyContent, $autoReplyHeaders);
        }

        echo "<script>
                alert('✅ Reservation saved & email sent successfully!');
                window.location.href='https://ticklingtummy.com/';
              </script>";

    } else {
        echo "<script>
                alert('❌ Error saving reservation: " . addslashes($stmt->error) . "');
                window.history.back();
              </script>";
    }

    $stmt->close();
}

$conn->close();
?>
