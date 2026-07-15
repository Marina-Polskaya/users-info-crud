<!DOCTYPE html>
<html lang="ru">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="route-name" content="{{ Route::currentRouteName() }}">
    @if (isset($id))
        <meta name="user-id" content="{{ $id }}">
    @endif
    <title>@yield(section: 'title')</title>
    @routes
    @vite(entrypoints: ['resources/scss/main.scss', 'resources/js/app.js'])
</head>

<body>
    <main>
        @yield(section: 'content')
    </main>
</body>

</html>