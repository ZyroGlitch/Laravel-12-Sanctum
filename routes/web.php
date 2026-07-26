<?php

use Illuminate\Support\Facades\Route;

Route::get('/{any}', function () {
    return view('app'); // your blade file that just loads the Vite React entrypoint
})->where('any', '.*');
