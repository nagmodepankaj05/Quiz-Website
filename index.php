<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>QuizeTaker.Com</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/css/all.min.css"
        integrity="sha512-Kc323vGBEqzTmouAECnVceyQqyqdsSiqLQISBL29aUW4U/M7pSPA/gEUZQqv1cwx4OnYxTxve5UMg5GT6L4JJg=="
        crossorigin="anonymous" referrerpolicy="no-referrer" />
    <link
        href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Exo+2:ital,wght@0,100..900;1,100..900&family=Exo:ital,wght@0,100..900;1,100..900&family=Gabarito&family=Lobster&family=Tagesschrift&family=Tangerine:wght@400;700&display=swap"
        rel="stylesheet">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant:ital,wght@0,300..700;1,300..700&display=swap"
        rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/css/all.min.css"
        integrity="sha512-Kc323vGBEqzTmouAECnVceyQqyqdsSiqLQISBL29aUW4U/M7pSPA/gEUZQqv1cwx4OnYxTxve5UMg5GT6L4JJg=="
        crossorigin="anonymous" referrerpolicy="no-referrer" />
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/css/all.min.css">
</head>

<body>

    <nav>
        <div class="navbar">

            <div class="logo">
                <h1>QuizeTaker.Com</h1>
            </div>

            <div class="nav-right">
                <div class="brand-logo">QT</div>

                <!-- <div class="auth-buttons">
                    <a href="login.html" class="btn login-btn">Login</a>
                    <a href="signup.html" class="btn signup-btn">Signup</a>
                </div> -->
            </div>

        </div>
    </nav>

    <main>

        <div class="category-wrapper">
            <div class="category-bar">
                <?php
                include "db.php";

                $query = "SELECT * FROM categories ORDER BY id ASC";
                $result = mysqli_query($conn, $query);

                while ($row = mysqli_fetch_assoc($result)) {
                ?>
                    
                    <button class="category-btn" data-target="<?php echo strtolower(str_replace(' ', '-', $row['name'])); ?>">
                        <i class="<?php echo $row['icon']; ?>"></i>
                        <?php echo $row['name']; ?>
                    </button>

                <?php } ?>

            </div>
        </div>

        <!-- <div class="quize-box-section">
            <div class="quize-box-title">
                <h1 id="coding"> <i class="fa-solid fa-code"></i> Programming Quizzes</h1>
            </div>
            <div class="quize-section">
                <div class="quize-box">
                    <div class="img-box">
                        <img src="html_quize_logo.png">
                    </div>
                    <div class="desc-sec">
                        <h2>Check your HTML knowledge</h2> <br>
                        <a href="htmlQuize.html" target="_blank"><button>Play Now</button></a>
                    </div>
                </div>
                <div class="quize-box">
                    <div class="img-box">
                        <img src="js_image.png">
                    </div>
                    <div class="desc-sec">
                        <h2>JavaScript Quizes</h2> <br>
                        <a href="jsQuize.html" target="_blank"><button>Play Now</button></a>
                    </div>
                </div>
                <div class="quize-box">
                    <div class="img-box">
                        <img src="css-quiz.png">
                    </div>
                    <div class="desc-sec">
                        <h2>Check your CSS knowledge</h2> <br>
                        <a href="cssQuizes.html" target="_blank"><button>Play Now</button></a>
                    </div>
                </div>
                <div class="quize-box">
                    <div class="img-box">
                        <img src="sql-image.jpg">
                    </div>
                    <div class="desc-sec">
                        <h2>Check your SQL knowledge</h2> <br>
                        <a href="sqlQuizes.html" target="_blank"><button>Play Now</button></a>
                    </div>
                </div>
            </div>
            <div class="quize-box-title">

                <h1 id="general-knowledge"> <i class="fa-solid fa-book"></i> General Knowledge Quizzes</h1>
            </div>
            <div class="quize-section">
                <div class="quize-box">
                    <div class="img-box">
                        <img src="sci-tech.jpg">
                    </div>
                    <div class="desc-sec">
                        <h2>Science & Technology Quizes</h2> <br>
                        <a href="sciTech.html" target="_blank"><button>Play Now</button></a>
                    </div>
                </div>
                <div class="quize-box">
                    <div class="img-box">
                        <img src="Current-Affairs.webp">
                    </div>
                    <div class="desc-sec">
                        <h2>Current Affairs & General Awareness</h2> <br>
                        <a href="current.html" target="_blank"><button>Play Now</button></a>
                    </div>
                </div>
                <div class="quize-box">
                    <div class="img-box">
                        <img src="personality2.jpg">
                    </div>
                    <div class="desc-sec">
                        <h2>Famous Personalities & Arts</h2> <br>
                        <a href="famous.html"><button>Play Now</button></a>
                    </div>
                </div>
                <div class="quize-box">
                    <div class="img-box">
                        <img src="economics.webp">
                    </div>
                    <div class="desc-sec">
                        <h2>Indian Polity & Economy</h2> <br>
                        <a href="echo.html"><button>Play Now</button></a>
                    </div>
                </div>
            </div>
            <div class="quize-box-title">

                <h1 id="geography"> <i class="fa-solid fa-earth-asia"></i> Geography Quizzes</h1>
            </div>
            <div class="quize-section">
                <div class="quize-box">
                    <div class="img-box">
                        <img src="world_geo.jpg">
                    </div>
                    <div class="desc-sec">
                        <h2>World Geography</h2> <br>
                        <a href="world.html" target="_blank"><button>Play Now</button></a>
                    </div>
                </div>
                <div class="quize-box">
                    <div class="img-box">
                        <img src="Environment_Ecology.jpeg">
                    </div>
                    <div class="desc-sec">
                        <h2>Environment & Ecology</h2> <br>
                        <a href="enviorment.html" target="_blank"><button>Play Now</button></a>
                    </div>
                </div>
                <div class="quize-box">
                    <div class="img-box">
                        <img src="indian_geo.jpg">
                    </div>
                    <div class="desc-sec">
                        <h2>Indian Geography</h2> <br>
                        <a href="indianGeo.html" target="_blank"><button>Play Now</button></a>
                    </div>
                </div>
                <div class="quize-box">
                    <div class="img-box">
                        <img src="Environment.jpeg">
                    </div>
                    <div class="desc-sec">
                        <h2>Environmental Geography</h2> <br>
                        <a href="envoirmentGeo.html"><button>Play Now</button></a>
                    </div>
                </div>
            </div>
            <div class="quize-box-title">

                <h1 id="sports"> <i class="fa-solid fa-trophy"></i> Sports Quizzes</h1>
            </div>
            <div class="quize-section">
                <div class="quize-box">
                    <div class="img-box">
                        <img src="cricket.jpg">
                    </div>
                    <div class="desc-sec">
                        <h2>Cricket Quizes</h2> <br>
                        <a href="cricket.html" target="_blank"><button>Play Now</button></a>
                    </div>
                </div>
                <div class="quize-box">
                    <div class="img-box">
                        <img src="Olympic.png">
                    </div>
                    <div class="desc-sec">
                        <h2>Olympics Quizes</h2> <br>
                        <a href="olympic.html" target="_blank"><button>Play Now</button></a>
                    </div>
                </div>
                <div class="quize-box">
                    <div class="img-box">
                        <img src="mixed_sports.jpg">
                    </div>
                    <div class="desc-sec">
                        <h2>Mixed Sports</h2> <br>
                        <a href="mixedSports.html" target="_blank"><button>Play Now</button></a>
                    </div>
                </div>
                <div class="quize-box">
                    <div class="img-box">
                        <img src="sports.jpg">
                    </div>
                    <div class="desc-sec">
                        <h2>Sports</h2> <br>
                        <a href="sports.html" target="_blank"><button>Play Now</button></a>
                    </div>
                </div>
            </div>
            
        </div> -->
        <div class="quize-box-section">

            <?php
            include "db.php";

            $categoryQuery = "SELECT * FROM categories ORDER BY id ASC";
            $categoryResult = mysqli_query($conn, $categoryQuery);

            while ($cat = mysqli_fetch_assoc($categoryResult)) {
                $catId = $cat['id'];
                $catName = $cat['name'];
                $catSlug = strtolower(str_replace(' ', '-', $catName));
                $catIcon = $cat['icon'];
            ?>


                <div class="section-title" id="<?php echo $catSlug; ?>">
                    <h1>
                        <span class="title-icon"><i class="<?php echo $catIcon; ?>"></i></span>
                        <?php echo $catName; ?> Quizzes
                    </h1>
                    <p class="section-subtitle">Sharpen your skills with interactive challenges</p>
                </div>


                <div class="quiz-scroll-wrapper">
                    <div class="quiz-grid horizontal">
                        <?php
                        $quizQuery = "SELECT * FROM quizzes WHERE category_id = $catId";
                        $quizResult = mysqli_query($conn, $quizQuery);

                        while ($quiz = mysqli_fetch_assoc($quizResult)) {
                        ?>
                            <div class="quiz-card modern">

                                <div class="quiz-badge"><?php echo $quiz['badge']; ?></div>

                                <div class="quiz-image">
                                    <img src="<?php echo $quiz['image']; ?>" alt="">
                                </div>

                                <div class="quiz-content">
                                    <h2><?php echo $quiz['title']; ?></h2>
                                    <p><?php echo $quiz['description']; ?></p>

                                    <div class="quiz-footer">
                                        <span class="quiz-level"><?php echo $quiz['level']; ?></span>
                                        <a href="<?php echo $quiz['link']; ?>" class="play-btn">Play Now</a>
                                    </div>
                                </div>

                            </div>
                        <?php } ?>
                    </div>
                </div>

            <?php } ?>

        </div>

        <div class="goTop">
            <button onclick="ScrollHome()">
                <i class="fa-solid fa-jet-fighter-up"></i>
                <div class="topText">TOP</div>
            </button>
        </div>
    </main>
    <footer>

    </footer>
    <script src="script.js"></script>
</body>

</html>