<?php

use App\Http\Controllers\Api\ArtikelController;
use App\Http\Controllers\Api\DemoController;
use App\Http\Controllers\Api\KategoriController;
use App\Http\Controllers\Api\KomentarController;
use App\Http\Controllers\Api\LikeController;
use App\Http\Controllers\Api\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::middleware('throttle:10,1')->group(function () {
    Route::post('/register', App\Http\Controllers\Api\RegisterController::class)->name('register');
    Route::post('/login', App\Http\Controllers\Api\LoginController::class)->name('login');
    Route::post('/loginuser', App\Http\Controllers\Api\LoginUserController::class)->name('loginuser');
});

Route::post('/logout', App\Http\Controllers\Api\LogoutController::class)->name('logout');

Route::post('/demo/enter', [DemoController::class, 'enter'])->middleware('throttle:10,1');
Route::post('/demo/switch', [DemoController::class, 'switchRole'])->middleware('auth:api');
Route::post('/demo/reset', [DemoController::class, 'reset'])->middleware(['auth:api', 'throttle:5,1']);
Route::post('/demo/exit', [DemoController::class, 'exit']);

Route::get('/kategoris', [KategoriController::class, 'index']);
Route::get('/kategoris/{kategori}', [KategoriController::class, 'show']);
Route::get('/artikels', [ArtikelController::class, 'index']);
Route::get('/artikels/{artikel}', [ArtikelController::class, 'show']);

Route::get('/indexkategori', [KategoriController::class, 'indexkategori']);
Route::get('/indexartikel', [ArtikelController::class, 'indexartikel']);
Route::get('/indexartikel1', [ArtikelController::class, 'indexartikel1']);
Route::get('/indexkomentar', [KomentarController::class, 'indexkomentar']);
Route::get('/indexlike', [LikeController::class, 'indexlike']);
Route::post('/checklike', [LikeController::class, 'checklike']);

Route::middleware('auth:api')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    Route::post('/komentars', [KomentarController::class, 'store']);
    Route::post('/like', [LikeController::class, 'like']);
    Route::post('/unlike', [LikeController::class, 'unlike']);
});

Route::middleware(['auth:api', 'admin'])->group(function () {
    Route::post('/kategoris', [KategoriController::class, 'store']);
    Route::put('/kategoris/{kategori}', [KategoriController::class, 'update']);
    Route::patch('/kategoris/{kategori}', [KategoriController::class, 'update']);
    Route::delete('/kategoris/{kategori}', [KategoriController::class, 'destroy']);

    Route::post('/artikels', [ArtikelController::class, 'store']);
    Route::put('/artikels/{artikel}', [ArtikelController::class, 'update']);
    Route::patch('/artikels/{artikel}', [ArtikelController::class, 'update']);
    Route::delete('/artikels/{artikel}', [ArtikelController::class, 'destroy']);

    Route::get('/komentars', [KomentarController::class, 'index']);
    Route::get('/komentars/{komentar}', [KomentarController::class, 'show']);
    Route::put('/komentars/{komentar}', [KomentarController::class, 'update']);
    Route::patch('/komentars/{komentar}', [KomentarController::class, 'update']);
    Route::delete('/komentars/{komentar}', [KomentarController::class, 'destroy']);

    Route::get('/users', [UserController::class, 'index']);
    Route::get('/indexuser', [UserController::class, 'indexuser']);
});
