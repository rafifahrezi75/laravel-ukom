<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class DemoController extends Controller
{
    private const ROLE_EMAIL_MAP = [
        'admin' => 'admin@inkel.id',
        'user' => 'budi.santoso@gmail.com',
    ];

    private function ensureFreshDemoData(): void
    {
        $lastReset = Cache::get('demo_last_reset_at');
        if (! $lastReset || now()->diffInMinutes($lastReset) >= 60 || User::count() === 0) {
            (new DatabaseSeeder())->run();
            Cache::put('demo_last_reset_at', now(), now()->addHours(2));
        }
    }

    public function enter(Request $request)
    {
        if (! config('app.demo_mode')) {
            return response()->json(['message' => 'Mode demo tidak aktif.'], 403);
        }
        $roleKey = (string) ($request->input('role') ?: 'admin');
        if (! isset(self::ROLE_EMAIL_MAP[$roleKey])) {
            $roleKey = 'admin';
        }

        $this->ensureFreshDemoData();

        $demoUser = User::where('email', self::ROLE_EMAIL_MAP[$roleKey])->firstOrFail();
        $token = auth()->guard('api')->login($demoUser);

        return response()->json([
            'success' => true,
            'message' => 'Berhasil masuk Mode Demo.',
            'user' => $demoUser,
            'token' => $token,
            'demo_mode' => true,
            'demo_role' => $roleKey,
        ]);
    }

    public function switchRole(Request $request)
    {
        if (! config('app.demo_mode')) {
            return response()->json(['message' => 'Mode demo tidak aktif.'], 403);
        }
        $roleKey = (string) ($request->input('role') ?: 'admin');
        if (! isset(self::ROLE_EMAIL_MAP[$roleKey])) {
            $roleKey = 'admin';
        }

        $demoUser = User::where('email', self::ROLE_EMAIL_MAP[$roleKey])->firstOrFail();
        $token = auth()->guard('api')->login($demoUser);

        return response()->json([
            'success' => true,
            'message' => 'Berhasil beralih peran demo.',
            'user' => $demoUser,
            'token' => $token,
            'demo_mode' => true,
            'demo_role' => $roleKey,
        ]);
    }

    public function reset()
    {
        if (! config('app.demo_mode')) {
            return response()->json(['message' => 'Mode demo tidak aktif.'], 403);
        }
        (new DatabaseSeeder())->run();
        Cache::put('demo_last_reset_at', now(), now()->addHours(2));

        return response()->json([
            'success' => true,
            'message' => 'Data demo berhasil di-reset ke kondisi awal.',
        ]);
    }

    public function exit()
    {
        try {
            auth()->guard('api')->logout();
        } catch (\Throwable $e) {
        }

        return response()->json([
            'success' => true,
            'message' => 'Keluar dari Mode Demo.',
        ]);
    }
}
