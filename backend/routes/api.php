<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\DepartmentController;
use App\Http\Controllers\AttendanceController;
use App\Http\Controllers\ReportController;

// ── Public auth routes ──────────────────────────────────────────────
Route::post('login', [AuthController::class, 'login']);

// ── Protected routes (require a valid Sanctum bearer token) ────────
Route::middleware('auth:sanctum')->group(function () {
    Route::post('logout', [AuthController::class, 'logout']);
    Route::get('user', [AuthController::class, 'me']);

    Route::apiResource('employees', EmployeeController::class);
    Route::apiResource('departments', DepartmentController::class);

    Route::get('attendance/summary', [AttendanceController::class, 'summary']);
    Route::get('attendance', [AttendanceController::class, 'index']);
    Route::post('attendance', [AttendanceController::class, 'store']);
    Route::delete('attendance/{id}', [AttendanceController::class, 'destroy']);

    Route::get('reports/overview', [ReportController::class, 'overview']);
});
