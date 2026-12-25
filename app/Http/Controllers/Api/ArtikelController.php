<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\UkomResource;
use App\Models\Artikel;
use App\Models\Komentar;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;

class ArtikelController extends Controller
{
    private function baseQuery(Request $request)
    {
        $query = Artikel::query()
            ->join('kategoris', 'artikels.idkategori', '=', 'kategoris.id')
            ->select(['artikels.*', 'kategoris.kategori'])
            ->withCount([
                'likes',
                'komentars' => fn ($q) => $q->whereIn('statuskomen', [1, 3]),
            ]);

        if (! $request->boolean('all')) {
            $query->where('artikels.is_published', true);
        }

        if ($q = trim((string) $request->query('q', ''))) {
            $query->where(function ($sub) use ($q) {
                $sub->where('artikels.judul', 'like', "%{$q}%")
                    ->orWhere('artikels.excerpt', 'like', "%{$q}%")
                    ->orWhere('artikels.content', 'like', "%{$q}%")
                    ->orWhere('artikels.penulis', 'like', "%{$q}%");
            });
        }

        if ($kat = trim((string) $request->query('kategori', ''))) {
            $query->where(function ($sub) use ($kat) {
                $sub->where('kategoris.kategori', $kat)
                    ->orWhere('artikels.idkategori', $kat);
            });
        }

        if ($status = $request->query('status')) {
            $query->where('artikels.status', (int) $status);
        }

        if ($request->query('sort') === 'popular') {
            $query->orderByDesc('likes_count')->orderByDesc('artikels.views');
        } else {
            $query->orderByDesc('artikels.tgl')->orderByDesc('artikels.id');
        }

        return $query;
    }

    private function uniqueSlug(string $title, ?int $ignoreId = null): string
    {
        $base = Str::slug($title) ?: 'artikel';
        $slug = $base;
        $i = 2;
        while (
            Artikel::where('slug', $slug)
                ->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))
                ->exists()
        ) {
            $slug = "{$base}-{$i}";
            $i++;
        }
        return $slug;
    }

    private function extractExcerpt(string $content, ?string $custom = null): string
    {
        if ($custom && trim($custom) !== '') {
            return trim($custom);
        }
        $clean = preg_replace('/^(##\s*|>\s*)/m', '', $content);
        return Str::limit(trim(preg_replace('/\s+/', ' ', (string) $clean)), 180);
    }

    public function index(Request $request)
    {
        $perPage = min(50, max(5, (int) $request->query('per_page', 10)));
        $artikels = $this->baseQuery($request)->paginate($perPage);
        return new UkomResource(true, 'List Data Artikel', $artikels);
    }

    public function indexartikel(Request $request)
    {
        $artikels = $this->baseQuery($request)->get();
        return new UkomResource(true, 'List Data Artikel', $artikels);
    }

    public function indexartikel1(Request $request)
    {
        $artikels = $this->baseQuery($request)->where('artikels.status', 1)->get();
        return new UkomResource(true, 'List Data Artikel Utama', $artikels);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'image'      => 'required|image|mimes:jpeg,png,jpg,webp|max:2048',
            'judul'      => 'required|string|max:255',
            'idkategori' => 'required|integer|exists:kategoris,id',
            'tgl'        => 'required|date',
            'penulis'    => 'required|string|max:120',
            'status'     => 'required|integer|in:1,2,3',
            'content'    => 'required|string|min:20',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $image = $request->file('image');
        $image->storeAs('public/artikels', $image->hashName());

        $content = (string) $request->content;
        $excerpt = $this->extractExcerpt($content, $request->input('excerpt'));
        $paras = array_values(array_filter(array_map('trim', explode("\n\n", $content))));

        $artikel = Artikel::create([
            'image'        => $image->hashName(),
            'judul'        => $request->judul,
            'slug'         => $this->uniqueSlug($request->judul),
            'idkategori'   => (int) $request->idkategori,
            'tgl'          => $request->tgl,
            'penulis'      => $request->penulis,
            'status'       => (int) $request->status,
            'excerpt'      => $excerpt,
            'content'      => $content,
            'views'        => 0,
            'is_published' => filter_var($request->input('is_published', true), FILTER_VALIDATE_BOOLEAN),
            'para1'        => $paras[0] ?? $excerpt,
            'para2'        => $paras[1] ?? '',
            'para3'        => $paras[2] ?? '',
            'para4'        => $paras[3] ?? '',
        ]);

        return new UkomResource(true, 'Data Artikel Berhasil Ditambahkan!', $artikel);
    }

    public function show(Request $request, $idOrSlug)
    {
        $artikel = Artikel::query()
            ->join('kategoris', 'artikels.idkategori', '=', 'kategoris.id')
            ->select(['artikels.*', 'kategoris.kategori'])
            ->withCount([
                'likes',
                'komentars' => fn ($q) => $q->whereIn('statuskomen', [1, 3]),
            ])
            ->where(function ($q) use ($idOrSlug) {
                $q->where('artikels.slug', $idOrSlug);
                if (ctype_digit((string) $idOrSlug)) {
                    $q->orWhere('artikels.id', (int) $idOrSlug);
                }
            })
            ->first();

        if (! $artikel) {
            return response()->json([
                'success' => false,
                'message' => 'Artikel tidak ditemukan.',
            ], 404);
        }

        if (! $request->boolean('preview')) {
            Artikel::where('id', $artikel->id)->increment('views');
            $artikel->views = (int) $artikel->views + 1;
        }

        $comments = Komentar::query()
            ->join('users', 'komentars.iduser', '=', 'users.id')
            ->select(['komentars.*', 'users.name'])
            ->where('komentars.idartikel', $artikel->id)
            ->whereIn('komentars.statuskomen', [1, 3])
            ->latest('komentars.id')
            ->get();

        $userId = auth()->guard('api')->id();
        $likedByMe = $userId
            ? $artikel->likes()->where('iduser', $userId)->exists()
            : false;

        $data = $artikel->toArray();
        $data['comments'] = $comments;
        $data['liked_by_me'] = $likedByMe;

        return new UkomResource(true, 'Detail Data Artikel!', $data);
    }

    public function update(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'image'      => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
            'judul'      => 'required|string|max:255',
            'idkategori' => 'required|integer|exists:kategoris,id',
            'tgl'        => 'required|date',
            'penulis'    => 'required|string|max:120',
            'status'     => 'required|integer|in:1,2,3',
            'content'    => 'required|string|min:20',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $artikel = Artikel::find($id);
        if (! $artikel) {
            return response()->json(['message' => 'Artikel tidak ditemukan.'], 404);
        }

        $content = (string) $request->content;
        $excerpt = $this->extractExcerpt($content, $request->input('excerpt'));
        $paras = array_values(array_filter(array_map('trim', explode("\n\n", $content))));

        $payload = [
            'judul'        => $request->judul,
            'slug'         => $this->uniqueSlug($request->judul, $artikel->id),
            'idkategori'   => (int) $request->idkategori,
            'tgl'          => $request->tgl,
            'penulis'      => $request->penulis,
            'status'       => (int) $request->status,
            'excerpt'      => $excerpt,
            'content'      => $content,
            'is_published' => filter_var($request->input('is_published', $artikel->is_published), FILTER_VALIDATE_BOOLEAN),
            'para1'        => $paras[0] ?? $excerpt,
            'para2'        => $paras[1] ?? '',
            'para3'        => $paras[2] ?? '',
            'para4'        => $paras[3] ?? '',
        ];

        if ($request->hasFile('image')) {
            $image = $request->file('image');
            $image->storeAs('public/artikels', $image->hashName());
            if (! str_starts_with((string) $artikel->getRawOriginal('image'), 'http')) {
                Storage::delete('public/artikels/' . basename((string) $artikel->getRawOriginal('image')));
            }
            $payload['image'] = $image->hashName();
        }

        $artikel->update($payload);

        return new UkomResource(true, 'Data Artikel Berhasil Diubah!', $artikel);
    }

    public function destroy($id)
    {
        $artikel = Artikel::find($id);
        if (! $artikel) {
            return response()->json(['message' => 'Artikel tidak ditemukan.'], 404);
        }

        if (! str_starts_with((string) $artikel->getRawOriginal('image'), 'http')) {
            Storage::delete('public/artikels/' . basename((string) $artikel->getRawOriginal('image')));
        }
        $artikel->delete();

        return new UkomResource(true, 'Data Artikel Berhasil Dihapus!', null);
    }
}
