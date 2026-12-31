<!doctype html>
<html lang="ckb" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Home">
<link rel="apple-touch-icon" href="icon.png">
<link rel="manifest" href="manifest.json">
<link rel="stylesheet" href="style.css">
<title>Home</title>
</head>
<body>
<header>
  <h1>Home</h1>
  <input id="search" type="search" placeholder="گەڕان بە ناو یان گەڕەک" aria-label="گەڕان">
  <nav id="filters">
    <button data-f="all" class="on">هەموو</button>
    <button data-f="sale">فرۆشتن</button>
    <button data-f="rent">کرێ</button>
  </nav>
</header>
<main id="list"></main>
<button id="add">زیادکردنی خانوو</button>
<dialog id="sheet">
  <form id="form">
    <h2>خانووی نوێ</h2>
    <label>ناونیشانی ڕیکلام<input name="title" required></label>
    <label>گەڕەک و شار<input name="area" required></label>
    <label>جۆر<select name="type"><option value="sale">فرۆشتن</option><option value="rent">کرێ</option></select></label>
    <label>نرخ (دۆلار)<input name="price" type="number" inputmode="numeric" min="0" required></label>
    <label>ڕووبەر (مەتر دووجا)<input name="size" type="number" inputmode="numeric" min="0" required></label>
    <label>ژمارەی ژووری نووستن<input name="rooms" type="number" inputmode="numeric" min="0" required></label>
    <label>ژمارەی مۆبایل<input name="phone" type="tel" dir="ltr" required></label>
    <label>وێنەی خانوو<input name="image" type="file" accept="image/*" required></label>
    <button type="submit" class="main">پاشەکەوتکردن</button>
    <button type="button" id="close">پاشگەزبوونەوە</button>
  </form>
</dialog>
<script type="module" src="app.js"></script>
</body>
</html>
