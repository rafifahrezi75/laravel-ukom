<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Artikel extends Model
{
    use HasFactory;

    protected $fillable = [
        'image',
        'judul',
        'slug',
        'idkategori',
        'tgl',
        'penulis',
        'status',
        'excerpt',
        'content',
        'views',
        'is_published',
        'para1',
        'para2',
        'para3',
        'para4',
    ];

    protected $casts = [
        'is_published' => 'boolean',
        'views' => 'integer',
    ];

    protected function image(): Attribute
    {
        return Attribute::make(
            get: fn ($image) => str_starts_with((string) $image, 'http') ? $image : asset('/storage/artikels/' . $image),
        );
    }

    public function likes()
    {
        return $this->hasMany(Like::class, 'idartikel');
    }

    public function komentars()
    {
        return $this->hasMany(Komentar::class, 'idartikel');
    }
}
