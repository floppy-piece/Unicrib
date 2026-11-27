<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\ContactMessage;
use App\Models\Driver;
use App\Models\MpesaTransaction;
use App\Models\Payment;
use App\Models\Property;
use App\Models\StorageBooking;
use App\Models\Transport;
use App\Models\User;
use Illuminate\Support\Facades\Schema;

class DashboardController extends Controller
{
    public function index()
    {
        $totalUsers = User::count();
        $totalLandlords = User::where('category', 'landlord')->count();
        $totalStudents = User::where('category', 'student')->count();
        $totalDrivers = Driver::count();
        $newUsersThisMonth = User::where('created_at', '>=', now()->startOfMonth())->count();

        $totalProperties = Property::count();
        $verifiedProperties = Property::whereRaw('is_verified = true')->count();
        $unverifiedProperties = Property::whereRaw('is_verified = false')->count();
        $propertiesThisMonth = Property::where('created_at', '>=', now()->startOfMonth())->count();

        $totalBookings = Booking::count();
        $pendingBookings = Booking::where('status', 'pending')->count();
        $approvedBookings = Booking::where('status', 'approved')->count();
        $rejectedBookings = Booking::where('status', 'rejected')->count();

        $totalRevenue = Payment::where('status', 'success')->sum('amount') / 100;
        $totalMpesaRevenue = Schema::hasTable('mpesa_transactions')
            ? MpesaTransaction::where('status', 'Completed')->sum('amount')
            : 0;
        $combinedRevenue = $totalRevenue + $totalMpesaRevenue;

        $totalContactMessages = ContactMessage::count();

        $recentUsers = User::latest()->take(5)->get();
        $recentProperties = Property::latest()->take(5)->get();
        $recentBookings = Booking::with(['student', 'property'])->latest()->take(5)->get();
        $recentTransports = Transport::with(['student', 'property'])->latest('assigned_at')->take(5)->get();
        $recentPayments = Payment::with('user')->latest()->take(5)->get();
        $recentContactMessages = ContactMessage::latest()->take(5)->get();

        $totalStorageBookings = StorageBooking::count();
        $storageStatusCounts = StorageBooking::selectRaw('status, COUNT(*) as total')
            ->groupBy('status')
            ->pluck('total', 'status')
            ->toArray();
        $recentStorageBookings = StorageBooking::with('user')->latest()->limit(5)->get();

        $userDistribution = [
            'Students' => $totalStudents,
            'Landlords' => $totalLandlords,
            'Drivers' => $totalDrivers,
            'Admins' => User::where('category', 'admin')->count(),
        ];

        $monthlyPayments = [];
        for ($i = 5; $i >= 0; $i--) {
            $month = now()->subMonths($i);
            $monthKey = $month->format('M Y');
            $rev = Payment::where('status', 'success')
                ->whereYear('created_at', $month->year)
                ->whereMonth('created_at', $month->month)
                ->sum('amount') / 100;
            $monthlyPayments[$monthKey] = $rev;
        }

        return view('admin.dashboard', compact(
            'totalUsers',
            'totalLandlords',
            'totalStudents',
            'totalDrivers',
            'newUsersThisMonth',
            'totalProperties',
            'verifiedProperties',
            'unverifiedProperties',
            'propertiesThisMonth',
            'totalBookings',
            'pendingBookings',
            'approvedBookings',
            'rejectedBookings',
            'combinedRevenue',
            'totalRevenue',
            'totalMpesaRevenue',
            'totalContactMessages',
            'recentUsers',
            'recentProperties',
            'recentBookings',
            'recentTransports',
            'recentPayments',
            'recentContactMessages',
            'totalStorageBookings',
            'storageStatusCounts',
            'recentStorageBookings',
            'userDistribution',
            'monthlyPayments',
        ));
    }
}
