<html>
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1">

          <link rel="stylesheet" href="{{asset('assets/css/styles.css')}}">

        <!-- =====BOX ICONS===== -->
        <link href='https://cdn.jsdelivr.net/npm/boxicons@2.0.5/css/boxicons.min.css' rel='stylesheet'>

        @viteReactRefresh 
        @vite(['resources/js/app.tsx' , 'resources/css/app.css'])
        @inertiaHead
    </head>
    <body>
        @inertia

             <!--===== SCROLL REVEAL =====-->
        <script src="https://unpkg.com/scrollreveal"></script>

        <!--===== MAIN JS =====-->
        <script src="{{asset('assets/js/main.js')}}"></script>
    </body>
</html>