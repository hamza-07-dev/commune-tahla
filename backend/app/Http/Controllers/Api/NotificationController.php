<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Notification;
use Illuminate\Http\Request;

class NotificationController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | index
    |--------------------------------------------------------------------------
    | GET /api/notifications
    | Authenticated — returns the current user's notifications, newest first.
    | Also returns unread count for the bell badge.
    */
    public function index(Request $request)
    {
        $notifications = Notification::where('user_id', $request->user()->id)->latest()->get();

        $unreadCount = $notifications->where('is_read', false)->count();

        return response()->json([
            'notifications' => $notifications,
            'unread_count'  => $unreadCount,
        ], 200);
    }

    /*
    |--------------------------------------------------------------------------
    | markAsRead
    |--------------------------------------------------------------------------
    | PUT /api/notifications/{id}/read
    | Authenticated — marks a single notification as read.
    | Only the owner can mark their own notification.
    */
    public function markAsRead(Request $request, $id)
    {
        $notification = Notification::where('id',      $id)
            ->where('user_id', $request->user()->id)
            ->first();

        if (!$notification) {
            return response()->json([
                'message' => 'Notification not found.',
            ], 404);
        }

        $notification->update(['is_read' => true]);

        return response()->json([
            'message'      => 'Notification marked as read.',
            'notification' => $notification,
        ], 200);
    }

    /*
    |--------------------------------------------------------------------------
    | markAllAsRead
    |--------------------------------------------------------------------------
    | PUT /api/notifications/read-all
    | Authenticated — marks ALL of the user's notifications as read at once.
    */
    public function markAllAsRead(Request $request)
    {
        Notification::where('user_id', $request->user()->id)
            ->where('is_read', false)
            ->update(['is_read' => true]);

        return response()->json([
            'message' => 'All notifications marked as read.',
        ], 200);
    }
}