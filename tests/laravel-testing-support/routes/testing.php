<?php

use App\Http\Controllers\Testing\TestingStateController;
use Illuminate\Support\Facades\Route;

Route::prefix('_testing')->group(function () {
    Route::post('/seed', [TestingStateController::class, 'seed']);
    Route::post('/scenario', [TestingStateController::class, 'scenario']);
    Route::post('/artisan', [TestingStateController::class, 'artisan']);
});