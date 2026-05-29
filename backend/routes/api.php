<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\ArticleController;
use App\Http\Controllers\Api\AnnouncementController;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Api\ServiceRequestController;
use App\Http\Controllers\Api\NotificationController;

use App\Models\User;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

/*
|--------------------------------------------------------------------------
| Test Route
|--------------------------------------------------------------------------
*/
Route::get('/test', function () {
    return response()->json([
        'message' => 'API works'
    ]);
});

/*
|--------------------------------------------------------------------------
| Public Authentication Routes
|--------------------------------------------------------------------------
*/
Route::post('/register', [AuthController::class, 'register']);

Route::post('/login', [AuthController::class, 'login']);

/*
|--------------------------------------------------------------------------
| Public Content Routes
|--------------------------------------------------------------------------
*/

// Categories
Route::get('/categories', [CategoryController::class, 'index']);

// Articles
Route::get('/articles', [ArticleController::class, 'index']);

Route::get('/articles/{id}', [ArticleController::class, 'show']);

// Announcements
Route::get('/announcements', [AnnouncementController::class, 'index']);

Route::get('/announcements/{id}', [AnnouncementController::class, 'show']);

// Services
Route::get('/services', [ServiceController::class, 'index']);

/*
|--------------------------------------------------------------------------
| Protected Routes (Authenticated Users)
|--------------------------------------------------------------------------
*/
Route::middleware('auth:sanctum')->group(function () {

    /*
    |--------------------------------------------------------------------------
    | Authentication
    |--------------------------------------------------------------------------
    */

    Route::post('/logout', [AuthController::class, 'logout']);

    Route::get('/me', function (Request $request) {

        return response()->json([
            'user' => $request->user()
        ]);

    });

    /*
    |--------------------------------------------------------------------------
    | Service Requests
    |--------------------------------------------------------------------------
    */

    Route::post('/requests', [ServiceRequestController::class, 'store']);

    Route::get('/my-requests', [ServiceRequestController::class, 'myRequests']);

    /*
    |--------------------------------------------------------------------------
    | Notifications
    |--------------------------------------------------------------------------
    */

    Route::get('/notifications', [NotificationController::class, 'index']);

    Route::put('/notifications/read-all', [NotificationController::class, 'markAllAsRead']);

    Route::put('/notifications/{id}/read', [NotificationController::class, 'markAsRead']);

    /*
    |--------------------------------------------------------------------------
    | Admin Routes
    |--------------------------------------------------------------------------
    */
    Route::middleware('admin')->group(function () {

        /*
        |--------------------------------------------------------------------------
        | Admin Test
        |--------------------------------------------------------------------------
        */

        Route::get('/admin-test', function () {

            return response()->json([
                'message' => 'Admin access granted'
            ]);

        });

        /*
        |--------------------------------------------------------------------------
        | Users Management
        |--------------------------------------------------------------------------
        */

        Route::get('/users', function () {

            $users = User::orderBy('created_at', 'desc')->get([
                'id',
                'name',
                'email',
                'role',
                'created_at'
            ]);

            return response()->json([
                'users' => $users
            ]);

        });

        /*
        |--------------------------------------------------------------------------
        | Categories Management
        |--------------------------------------------------------------------------
        */

        Route::post('/categories', [CategoryController::class, 'store']);

        /*
        |--------------------------------------------------------------------------
        | Articles Management
        |--------------------------------------------------------------------------
        */

        Route::post('/articles', [ArticleController::class, 'store']);

        Route::put('/articles/{id}', [ArticleController::class, 'update']);

        Route::delete('/articles/{id}', [ArticleController::class, 'destroy']);

        /*
        |--------------------------------------------------------------------------
        | Announcements Management
        |--------------------------------------------------------------------------
        */

        Route::post('/announcements', [AnnouncementController::class, 'store']);

        Route::put('/announcements/{id}', [AnnouncementController::class, 'update']);

        Route::delete('/announcements/{id}', [AnnouncementController::class, 'destroy']);

        /*
        |--------------------------------------------------------------------------
        | Services Management
        |--------------------------------------------------------------------------
        */

        Route::post('/services', [ServiceController::class, 'store']);

        /*
        |--------------------------------------------------------------------------
        | Requests Management
        |--------------------------------------------------------------------------
        */

        Route::get('/requests', [ServiceRequestController::class, 'allRequests']);

        Route::put('/requests/{id}', [ServiceRequestController::class, 'updateStatus']);

    });

});