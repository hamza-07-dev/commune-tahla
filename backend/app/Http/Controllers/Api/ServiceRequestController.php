<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ServiceRequest;
use Illuminate\Http\Request;

class ServiceRequestController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | store
    |--------------------------------------------------------------------------
    | POST /api/requests
    | Authenticated users only — submit a new service request.
    */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'service_id' => 'required|integer|exists:services,id',
            'message'    => 'nullable|string|max:1000',
        ]);

        /*
        | Check: prevent the same user from submitting a duplicate
        | pending request for the same service.
        */
        $duplicate = ServiceRequest::where('user_id',    $request->user()->id)
            ->where('service_id',   $validated['service_id'])
            ->where('status',       'pending')
            ->exists();

        if ($duplicate) {
            return response()->json([
                'message' => 'You already have a pending request for this service.',
            ], 422);
        }

        $serviceRequest = ServiceRequest::create([
            'user_id'    => $request->user()->id,
            'service_id' => $validated['service_id'],
            'message'    => $validated['message'] ?? null,
            'status'     => 'pending',
        ]);

        $serviceRequest->load('service');

        return response()->json([
            'message'         => 'Service request submitted successfully.',
            'service_request' => $serviceRequest,
        ], 201);
    }

    /*
    |--------------------------------------------------------------------------
    | myRequests
    |--------------------------------------------------------------------------
    | GET /api/my-requests
    | Authenticated users only — returns the current user's own requests.
    */
    public function myRequests(Request $request)
    {
        $requests = ServiceRequest::with('service')
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return response()->json([
            'requests' => $requests,
        ], 200);
    }

    /*
    |--------------------------------------------------------------------------
    | allRequests
    |--------------------------------------------------------------------------
    | GET /api/requests
    | Admin only — returns all requests across all users.
    */
    public function allRequests()
    {
        $requests = ServiceRequest::with(['user', 'service'])
            ->latest()
            ->get();

        return response()->json([
            'requests' => $requests,
        ], 200);
    }

    /*
    |--------------------------------------------------------------------------
    | updateStatus
    |--------------------------------------------------------------------------
    | PUT /api/requests/{id}
    | Admin only — update the status of a service request.
    |
    | Allowed statuses: pending | approved | rejected
    */
    public function updateStatus(Request $request, $id)
    {
        $serviceRequest = ServiceRequest::with(['user', 'service'])->find($id);

        if (!$serviceRequest) {
            return response()->json([
                'message' => 'Service request not found.',
            ], 404);
        }

        $validated = $request->validate([
            'status' => 'required|string|in:' . implode(',', ServiceRequest::STATUSES),
        ]);

        $serviceRequest->update(['status' => $validated['status']]);

        return response()->json([
            'message'         => 'Status updated successfully.',
            'service_request' => $serviceRequest,
        ], 200);
    }
}