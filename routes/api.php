<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\PostController;
use Illuminate\Support\Facades\Route;

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');




// Route::post('/register', [AuthController::class, 'register'])->name('auth.register');
// Route::post('/login', [AuthController::class, 'login'])->name('auth.login');

// Route::middleware('auth:sanctum')->group(function () {
//     //    Part #1 CRUD API
//     Route::get('/', [PostController::class, 'index'])->name('post.index');
//     Route::post('/', [PostController::class, 'store'])->name('post.store');
//     Route::get('/{post_id}', [PostController::class, 'show'])->name('post.show');
//     Route::put('/{post_id}', [PostController::class, 'update'])->name('post.update');
//     Route::delete('/{post_id}', [PostController::class, 'delete'])->name('post.delete');

//     // Part #2 CRUD API with Authentication
//     Route::post('/register', [AuthController::class, 'register'])->name('auth.register');
//     Route::post('/login', [AuthController::class, 'login'])->name('auth.login');
//     Route::post('/logout', [AuthController::class, 'logout'])
//         ->name('auth.logout')
//         ->middleware('auth:sanctum');
// });

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');

Route::get('/posts', [PostController::class, 'index']);
Route::get('/posts/{post_id}', [PostController::class, 'show']);
Route::post('/posts', [PostController::class, 'store']);
Route::put('/posts/{post_id}', [PostController::class, 'update']);
Route::delete('/posts/{post_id}', [PostController::class, 'delete']);
