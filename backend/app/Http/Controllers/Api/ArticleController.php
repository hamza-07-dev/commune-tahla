<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\Notification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ArticleController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | index — search + category + pagination (Day 13, unchanged)
    |--------------------------------------------------------------------------
    */
    public function index(Request $request)
    {
        $query = Article::with('category')->latest();

        if ($request->filled('search')) {
            $term = trim($request->input('search'));
            $query->where(function ($q) use ($term) {
                $q->where('title',   'like', "%{$term}%")
                  ->orWhere('content', 'like', "%{$term}%");
            });
        }

        if ($request->filled('category_id')) {
            $query->where('category_id', (int) $request->input('category_id'));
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

    /*
    |--------------------------------------------------------------------------
    | show
    |--------------------------------------------------------------------------
    */
    public function show($id)
    {
        $article = Article::with('category')->find($id);

        if (!$article) {
            return response()->json(['message' => 'Article not found.'], 404);
        }

        return response()->json(['article' => $article]);
    }

    /*
    |--------------------------------------------------------------------------
    | store — with optional image upload
    |--------------------------------------------------------------------------
    | Receives multipart/form-data (not JSON) when an image is included.
    | PHP/Laravel automatically populates $request->file() for uploaded files.
    */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title'       => 'required|string|max:255',
            'content'     => 'required|string',
            'category_id' => 'required|integer|exists:categories,id',
            /*
            | image validation rules:
            |   nullable   — image is optional
            |   image      — must be an image file (jpg, jpeg, png, gif, svg, webp)
            |   mimes      — restrict to these formats only
            |   max:2048   — maximum 2 MB (size is in kilobytes)
            */
            'image'       => 'nullable|image|mimes:jpeg,jpg,png,webp|max:2048',
        ]);

        /*
        |----------------------------------------------------------------------
        | Store image
        |----------------------------------------------------------------------
        | store('articles', 'public') places the file at:
        |   storage/app/public/articles/{hashed_filename}.jpg
        | Returns the relative path: "articles/{hashed_filename}.jpg"
        */
        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')
                ->store('articles', 'public');
        }

        $article = Article::create($validated);
        $article->load('category');

        Notification::broadcastToAll(
            '📰 New Article Published',
            "A new article has been published: \"{$article->title}\". Check it out now."
        );

        return response()->json([
            'message' => 'Article created successfully.',
            'article' => $article,
        ], 201);
    }

    /*
    |--------------------------------------------------------------------------
    | update — with optional image replacement
    |--------------------------------------------------------------------------
    */
    public function update(Request $request, $id)
    {
        $article = Article::find($id);

        if (!$article) {
            return response()->json(['message' => 'Article not found.'], 404);
        }

        $validated = $request->validate([
            'title'       => 'sometimes|required|string|max:255',
            'content'     => 'sometimes|required|string',
            'category_id' => 'sometimes|required|integer|exists:categories,id',
            'image'       => 'nullable|image|mimes:jpeg,jpg,png,webp|max:2048',
        ]);

        if ($request->hasFile('image')) {
            /*
            |------------------------------------------------------------------
            | Delete the old image before storing the new one.
            | Storage::disk('public')->delete() removes the file from disk.
            |------------------------------------------------------------------
            */
            if ($article->image) {
                Storage::disk('public')->delete($article->image);
            }

            $validated['image'] = $request->file('image')
                ->store('articles', 'public');
        }

        $article->update($validated);
        $article->load('category');

        return response()->json([
            'message' => 'Article updated successfully.',
            'article' => $article,
        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | destroy
    |--------------------------------------------------------------------------
    */
    public function destroy($id)
    {
        $article = Article::find($id);

        if (!$article) {
            return response()->json(['message' => 'Article not found.'], 404);
        }

        /* Clean up the image file from disk when deleting the article */
        if ($article->image) {
            Storage::disk('public')->delete($article->image);
        }

        $article->delete();

        return response()->json(['message' => 'Article deleted successfully.']);
    }
}