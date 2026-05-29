<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Notification extends Model
{
    use HasFactory;

    /*
    |--------------------------------------------------------------------------
    | Fillable
    |--------------------------------------------------------------------------
    */
    protected $fillable = [
        'user_id',
        'title',
        'message',
        'is_read',
    ];

    /*
    |--------------------------------------------------------------------------
    | Casts
    |--------------------------------------------------------------------------
    | Ensures is_read is always a boolean, not 0/1.
    */
    protected $casts = [
        'is_read' => 'boolean',
    ];

    /*
    |--------------------------------------------------------------------------
    | Relationships
    |--------------------------------------------------------------------------
    */

    /**
     * The user this notification belongs to.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /*
    |--------------------------------------------------------------------------
    | Helper: broadcast to all users
    |--------------------------------------------------------------------------
    | Creates one notification row per user.
    | Call this as a static factory from any controller.
    |
    | Usage:
    |   Notification::broadcastToAll('New Article', 'Check out our latest post.');
    */
    public static function broadcastToAll(string $title, string $message): void
    {
        $users = User::all(['id']);

        $rows = $users->map(fn ($u) => [
            'user_id'    => $u->id,
            'title'      => $title,
            'message'    => $message,
            'is_read'    => false,
            'created_at' => now(),
            'updated_at' => now(),
        ])->toArray();

        // Insert all in one query for efficiency
        static::insert($rows);
    }
}