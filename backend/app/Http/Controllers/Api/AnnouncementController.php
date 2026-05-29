<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use App\Models\Notification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class AnnouncementController extends Controller
{
    public function index(Request $request)
    {
        $query = Announcement::orderByDesc('is_pinned')->latest();

        if ($request->filled('search')) {
            $term = trim($request->input('search'));
            $query->where(function ($q) use ($term) {
                $q->where('title',   'like', "%{$term}%")
                  ->orWhere('content', 'like', "%{$term}%");
            });
        }

        $perPage   = min((int) $request->input('per_page', 6), 24);
        $paginated = $query->paginate($perPage);

        return response()->json([
            'data'         => $paginated->items(),
            'current_page' => $paginated->currentPage(),
            'last_page'    => $paginated->lastPage(),
            'per_page'     => $paginated->perPage(),
            'total'        => $paginated->total(),
            'from'         => $paginated->firstItem(),
            'to'           => $paginated->lastItem(),
        ]);
    }

    public function show($id)
    {
        $announcement = Announcement::find($id);

        if (!$announcement) {
            return response()->json(['message' => 'Announcement not found.'], 404);
        }

        return response()->json(['announcement' => $announcement]);
    }

    /*
    |--------------------------------------------------------------------------
    | store — with optional image upload
    |--------------------------------------------------------------------------
    */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title'     => 'required|string|max:255',
            'content'   => 'required|string',
            'is_pinned' => 'boolean',
            'image'     => 'nullable|image|mimes:jpeg,jpg,png,webp|max:2048',
        ]);

        $validated['is_pinned'] = $validated['is_pinned'] ?? false;

        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')
                ->store('announcements', 'public');
        }

        $announcement = Announcement::create($validated);

        $prefix = $announcement->is_pinned ? '📌 Pinned Announcement' : '📢 New Announcement';
        Notification::broadcastToAll(
            $prefix,
            "\"{$announcement->title}\" — tap to read the full announcement."
        );

        return response()->json([
            'message'      => 'Announcement created successfully.',
            'announcement' => $announcement,
        ], 201);
    }

    /*
    |--------------------------------------------------------------------------
    | update — with optional image replacement
    |--------------------------------------------------------------------------
    */
    public function update(Request $request, $id)
    {
        $announcement = Announcement::find($id);

        if (!$announcement) {
            return response()->json(['message' => 'Announcement not found.'], 404);
        }

        $validated = $request->validate([
            'title'     => 'sometimes|required|string|max:255',
            'content'   => 'sometimes|required|string',
            'is_pinned' => 'sometimes|boolean',
            'image'     => 'nullable|image|mimes:jpeg,jpg,png,webp|max:2048',
        ]);

        if ($request->hasFile('image')) {
            if ($announcement->image) {
                Storage::disk('public')->delete($announcement->image);
            }
            $validated['image'] = $request->file('image')
                ->store('announcements', 'public');
        }

        $announcement->update($validated);

        return response()->json([
            'message'      => 'Announcement updated successfully.',
            'announcement' => $announcement,
        ]);
    }

    public function destroy($id)
    {
        $announcement = Announcement::find($id);

        if (!$announcement) {
            return response()->json(['message' => 'Announcement not found.'], 404);
        }

        if ($announcement->image) {
            Storage::disk('public')->delete($announcement->image);
        }

        $announcement->delete();

        return response()->json(['message' => 'Announcement deleted successfully.']);
    }
}