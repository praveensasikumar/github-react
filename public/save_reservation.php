<?php
// Database connection settings
include_once "config.php";

// Connect to MySQL
$conn = new mysqli($host, $user, $pass, $db);

// Check connection
if ($conn->connect_error) {
    die("<script>
            alert('❌ Connection failed: " . addslashes($conn->connect_error) . "');
            window.history.back();
         </script>");
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name    = $_POST['name'];
    $phone   = $_POST['phone'];
    $persons = $_POST['persons'];
    $date    = $_POST['date'];
    $time    = $_POST['time'];
    $message = $_POST['message'];

    // Insert into DB
    $stmt = $conn->prepare("INSERT INTO reservations (name, phone, persons, date, time, message) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("ssssss", $name, $phone, $persons, $date, $time, $message);

    if ($stmt->execute()) {
        // ✅ Email details
        $to = "ticklingtummy.cbe@gmail.com";
        $subject = "🍴 New Reservation from Tickling Tummy Website";
        $headers  = "MIME-Version: 1.0\r\n";
        $headers .= "Content-type:text/html;charset=UTF-8\r\n";
        $headers .= "From: Tickling Tummy <no-reply@" . $_SERVER['SERVER_NAME'] . ">\r\n";
        $headers .= "Cc: backupmail@gmail.com\r\n"; // optional → remove if not needed

        $remote_address = $_SERVER['REMOTE_ADDR'];
        $host_address   = gethostbyaddr($_SERVER['REMOTE_ADDR']);

        $emailContent = "<html><body>
        <h2>New Reservation Details</h2>
        <table border='1' cellpadding='6' cellspacing='0' style='border-collapse: collapse;'>
            <tr><td><strong>Name</strong></td><td>$name</td></tr>
            <tr><td><strong>Phone</strong></td><td>$phone</td></tr>
            <tr><td><strong>Persons</strong></td><td>$persons</td></tr>
            <tr><td><strong>Date</strong></td><td>$date</td></tr>
            <tr><td><strong>Time</strong></td><td>$time</td></tr>
            <tr><td><strong>Message</strong></td><td>$message</td></tr>
            <tr><td><strong>IP Address</strong></td><td>$remote_address</td></tr>
            <tr><td><strong>Host Address</strong></td><td>$host_address</td></tr>
        </table>
        </body></html>";

        // Send email
        @mail($to, $subject, $emailContent, $headers);

        echo "<script>
                alert('✅ Reservation saved & email sent successfully!');
                window.history.back();
              </script>";
    } else {
        echo "<script>
                alert('❌ Error: " . addslashes($stmt->error) . "');
                window.history.back();
              </script>";
    }

    $stmt->close();
}
$conn->close();
?>
