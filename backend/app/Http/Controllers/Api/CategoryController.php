<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | index
    |--------------------------------------------------------------------------
    | GET /api/categories
    | Public — returns all categories with their article count.
    */
    public function index()
    {
        $categories = Category::withCount('articles')
            ->orderBy('name')
            ->get();

        return response()->json([
            'categories' => $categories,
        ], 200);
    }

    /*
    |--------------------------------------------------------------------------
    | store
    |--------------------------------------------------------------------------
    | POST /api/categories
    | Admin only — creates a new category.
    */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:categories,name',
        ]);

        $category = Category::create($validated);

        return response()->json([
            'message'  => 'Category created successfully.',
            'category' => $category,
        ], 201);
    }
}