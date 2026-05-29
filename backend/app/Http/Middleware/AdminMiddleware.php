<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AdminMiddleware
{
    /*
    |--------------------------------------------------------------------------
    | Admin Middleware
    |--------------------------------------------------------------------------
    | Runs AFTER auth:sanctum. Assumes the user is already authenticated.
    |
    | 401 → no authenticated user found
    | 403 → user is authenticated but role is not 'admin'
    | next → user is admin, allow through
    */

    public function handle(Request $request, Closure $next): Response
    {
        // Guard: should never reach here without auth:sanctum,
        // but we protect defensively anyway.
        if (!$request->user()) {
            return response()->json([
                'message' => 'Unauthenticated. Please log in.',
            ], 401);
        }

        // Role check
        if ($request->user()->role !== 'admin') {
            return response()->json([
                'message' => 'Forbidden. Admin access required.',
            ], 403);
        }

        return $next($request);
    }
}