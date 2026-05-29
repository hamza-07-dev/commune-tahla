<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('articles', function (Blueprint $table) {
            /*
            | Nullable — articles without images are valid.
            | Stores the relative path from the public disk root,
            | e.g. "articles/photo_6712abc.jpg"
            | Full URL = APP_URL . '/storage/' . image
            */
            $table->string('image')->nullable()->after('content');
        });
    }

    public function down(): void
    {
        Schema::table('articles', function (Blueprint $table) {
            $table->dropColumn('image');
        });
    }
};