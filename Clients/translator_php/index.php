
<?php
$result = "";
$error = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $text = trim($_POST["text"] ?? "");

    if ($text === "") {
        $error = "Please enter some text.";
    } else {

        $url = "http://localhost:8080/TranslatorService/api/translator/translate";

        $username = "translator";
        $password = "You_password";

        $ch = curl_init($url);

        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => $text,
        
            CURLOPT_HTTPHEADER => [
                "Content-Type: text/plain"
            ],
        
            CURLOPT_USERPWD => $username . ":" . $password,
            CURLOPT_HTTPAUTH => CURLAUTH_BASIC,
        
            CURLOPT_PROXY => "",
            CURLOPT_NOPROXY => "*",
        
            CURLOPT_TIMEOUT => 60
        ]);

        $response = curl_exec($ch);
        $statusCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);

        if (curl_errno($ch)) {
            $error = "Connection error: " . curl_error($ch);
        } elseif ($statusCode === 200) {
            $result = $response;
        } else {
            $error = "API Error (HTTP " . $statusCode . "): " . $response;
        }

        curl_close($ch);
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Darija Translator</title>

    <style>
        * {
            box-sizing: border-box;
        }

        body {
            margin: 0;
            font-family: Arial, sans-serif;
            background: #f3f5f9;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
        }

        .container {
            width: 90%;
            max-width: 650px;
            background: white;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 5px 25px rgba(0,0,0,0.08);
        }

        h1 {
            text-align: center;
            color: #243b63;
        }

        p {
            text-align: center;
            color: #777;
        }

        textarea {
            width: 100%;
            height: 150px;
            padding: 15px;
            border: 1px solid #ddd;
            border-radius: 10px;
            font-size: 16px;
            resize: vertical;
        }

        button {
            width: 100%;
            padding: 14px;
            margin-top: 15px;
            background: #315efb;
            color: white;
            border: none;
            border-radius: 10px;
            font-size: 16px;
            cursor: pointer;
        }

        button:hover {
            background: #244bd1;
        }

        .result, .error {
            margin-top: 20px;
            padding: 15px;
            border-radius: 10px;
            overflow-wrap: anywhere;
        }

        .result {
            background: #eaf8ef;
            color: #176b36;
        }

        .error {
            background: #fdecec;
            color: #a12626;
        }
    </style>
</head>

<body>

<div class="container">

    <h1>Darija Translator</h1>
    <p>Translate your text into Moroccan Darija</p>

    <form method="POST">

        <textarea name="text"
                  placeholder="Enter your text here..."
                  required><?= htmlspecialchars($_POST["text"] ?? "") ?></textarea>

        <button type="submit">Translate</button>

    </form>

    <?php if ($result !== ""): ?>
        <div class="result">
            <h3>Translation:</h3>
            <p><?= htmlspecialchars($result) ?></p>
        </div>
    <?php endif; ?>

    <?php if ($error !== ""): ?>
        <div class="error">
            <?= htmlspecialchars($error) ?>
        </div>
    <?php endif; ?>

</div>

</body>
</html>
