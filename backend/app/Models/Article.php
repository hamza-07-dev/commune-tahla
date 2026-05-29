<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Article extends Model
{
    use HasFactory;

    /*
    |--------------------------------------------------------------------------
    | Fillable
    |--------------------------------------------------------------------------
    */
    protected $fillable = [
        'title',
        'content',
        'category_id',
        'image',
    ];

    /*
    |--------------------------------------------------------------------------
    | Relationships
    |--------------------------------------------------------------------------
    */

    /**
     * An article belongs to one category.
     */
    public function getImageUrlAttribute(): ?string
    {
        if (!$this->image) return null;
        return config('app.url') . '/storage/' . $this->image;
    }

    /*
    | Append the accessor so it's included in JSON responses automatically.
    */
    protected $appends = ['image_url'];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }
}