<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('artikels', function (Blueprint $table) {
            $table->string('slug')->nullable()->unique()->after('judul');
            $table->text('excerpt')->nullable()->after('status');
            $table->longText('content')->nullable()->after('excerpt');
            $table->unsignedBigInteger('views')->default(0)->after('content');
            $table->boolean('is_published')->default(true)->after('views');
            $table->text('para1')->nullable()->change();
            $table->text('para2')->nullable()->change();
            $table->text('para3')->nullable()->change();
            $table->text('para4')->nullable()->change();
        });
    }

    public function down(): void
    {
        Schema::table('artikels', function (Blueprint $table) {
            $table->dropColumn(['slug', 'excerpt', 'content', 'views', 'is_published']);
        });
    }
};
