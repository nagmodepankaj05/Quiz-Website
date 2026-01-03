<?php
include "db.php";

$quiz_id = intval($_GET['quiz_id']);

$sql = "SELECT * FROM questions WHERE quiz_id = $quiz_id ORDER BY id ASC";
$res = $conn->query($sql);

$data = [];

while ($row = $res->fetch_assoc()) {
    $data[] = [
        "q" => $row['question'],
        "c" => [
            $row['option1'],
            $row['option2'],
            $row['option3'],
            $row['option4']
        ],
        "a" => array_search($row['correct_answer'], [
            $row['option1'],
            $row['option2'],
            $row['option3'],
            $row['option4']
        ]),
        "e" => $row['explanation']
    ];
}

echo json_encode($data);
