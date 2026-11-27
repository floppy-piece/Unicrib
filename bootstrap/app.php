<?php

use App\Http\Middleware\CheckCategory;
use App\Http\Middleware\EnsureLandlordVerified;
use App\Http\Middleware\EnsureStudentHasAccess;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->validateCsrfTokens(except: [
            'whatsapp/*',
        ]);

        $middleware->alias([
            'category' => CheckCategory::class,
            'studentAccess' => EnsureStudentHasAccess::class,
            'landlordVerified' => EnsureLandlordVerified::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        //
    })->create();
