<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Announcement extends Model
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
        'is_pinned',
        'image',
    ];

    /*
    |--------------------------------------------------------------------------
    | Casts
    |--------------------------------------------------------------------------
    | Ensures is_pinned is always returned as a true boolean (true/false)
    | rather than 1/0 from the database.
    */
    protected $casts = [
        'is_pinned' => 'boolean',
    ];

    public function getImageUrlAttribute(): ?string
    {
        if (!$this->image) return null;
        return config('app.url') . '/storage/' . $this->image;
    }

    protected $appends = ['image_url'];
}