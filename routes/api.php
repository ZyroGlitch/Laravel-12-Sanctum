<?php

use App\Http\Controllers\PostController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');

Route::get('/', [PostController::class, 'index'])->name('post.index');
Route::post('/', [PostController::class, 'store'])->name('post.store');
Route::get('/{post_id}', [PostController::class, 'show'])->name('post.show');
Route::put('/{post_id}', [PostController::class, 'update'])->name('post.update');
Route::delete('/{post_id}', [PostController::class, 'delete'])->name('post.delete');
