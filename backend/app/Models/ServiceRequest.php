<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ServiceRequest extends Model
{
    use HasFactory;

    /*
    |--------------------------------------------------------------------------
    | Table name
    |--------------------------------------------------------------------------
    | Explicitly declared to avoid any convention ambiguity.
    */
    protected $table = 'service_requests';

    /*
    |--------------------------------------------------------------------------
    | Fillable
    |--------------------------------------------------------------------------
    */
    protected $fillable = [
        'user_id',
        'service_id',
        'status',
        'message',
    ];

    /*
    |--------------------------------------------------------------------------
    | Allowed status values
    |--------------------------------------------------------------------------
    | Used by the controller for validation.
    */
    const STATUSES = ['pending', 'approved', 'rejected'];

    /*
    |--------------------------------------------------------------------------
    | Relationships
    |--------------------------------------------------------------------------
    */

    /**
     * The user who submitted this request.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * The service this request is for.
     */
    public function service()
    {
        return $this->belongsTo(Service::class);
    }
}